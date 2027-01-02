/*
 * This file is part of BitGauge.
 *
 * Copyright (c) 2026 Roberto Leinardi
 *
 * BitGauge is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * BitGauge is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with BitGauge.  If not, see <http://www.gnu.org/licenses/>.
 */

//! Which CI jobs a change may skip (AGENTS.md, No gate passes on nothing), and the gates that stand
//! for them: the rules that decide it (`.github/ci-changes.rules`), and `ci.yaml`'s wiring to
//! gh-composite-actions' `ci-changes` and `ci-result`. A skip is allowed only on an explicit
//! `false`; anything that cannot be judged runs every check. The checks are `repo_meta::ci`'s, which
//! holds their negative controls; the ones here show that each reads this repository's own files.
//! BitGauge's own are the files its code embeds or reads, and the reason a fork's pull request fails.

use std::collections::BTreeSet;

use regex::Regex;
use repo_meta::ci::{
    AuditSplit, ChangeRules, CiGates, CiWiring, JobSkip, Output, cache_problems, python_problems,
};
use repo_meta::yaml::{self, Value};
use repo_meta::{Problem, report, strings};

const CI: &str = ".github/workflows/ci.yaml";
const WARM_UP: &str = ".github/workflows/pre-commit-warmup.yaml";
const RULES: &str = ".github/ci-changes.rules";
const HOOKS: &str = ".pre-commit-config.yaml";

/// What `make audit-deps` reads or runs beside cargo-deny's own inputs, which `ChangeRules` knows.
const AUDIT_INPUTS: &[&str] = &[
    CI,
    "deny-shipped.toml",
    "web/.npmrc",
    "web/package-lock.json",
    "web/package.json",
];

/// The reviewdog jobs: annotation only, not needed by ci-result.
const ANNOTATE_ONLY: &[&str] = &[
    "actionlint",
    "pre-commit-hooks",
    "markdownlint",
    "shellcheck",
    "yamllint",
];

const GATES: CiGates<'static> = CiGates {
    result_job: "ci-result",
    pre_commit_job: "pre-commit-all",
    annotate_only: ANNOTATE_ONLY,
    skipped_hook_runners: &[
        ("meta-tests", "repo-gates"),
        ("cargo-test", "rust"),
        ("cargo-deny", "rust"),
        ("cargo-deny-shipped", "rust"),
        ("audit-deps-web", "audit"),
    ],
};

const WIRING: CiWiring<'static> = CiWiring {
    file: CI,
    result_job: "ci-result",
    changes_job: "changes",
    annotate_only: ANNOTATE_ONLY,
    skips: &[
        JobSkip::non_pr("conventional-commits"),
        JobSkip::unneeded("rust", Output::Code),
        JobSkip::unneeded("web", Output::Code),
        JobSkip::unneeded("credentials", Output::Code),
        // A fork's pull request gets no dhi.io credentials: image is skipped and the verdict fails.
        JobSkip::unneeded("image", Output::Code).and("needs.credentials.outputs.pull == 'true'"),
        JobSkip::unneeded("e2e", Output::Code),
        JobSkip::unneeded("audit", Output::Deps),
    ],
};

const AUDIT: AuditSplit<'static> = AuditSplit {
    file: CI,
    offline_job: "rust",
    audit_job: "audit",
    audit_command: "make audit-deps",
};

fn parse(file: &str, content: &str) -> Value {
    yaml::parse(file, content).unwrap_or_else(|problem| panic!("{problem}"))
}

/// A verdict that does not say why a fork's pull request fails: its maintainer has to merge it
/// another way (docs/internal/release.md, Required Checks and Fork Pull Requests), which a bare
/// `image: skipped` does not tell. The message comes before the verdict, whose failure would skip it.
fn fork_problems(ci: &Value) -> Vec<Problem> {
    let first = &ci["jobs"]["ci-result"]["steps"][0];
    let explains = first["if"] == "needs.credentials.outputs.pull == 'false'"
        && first["run"]
            .as_str()
            .is_some_and(|run| run.starts_with("echo \"::error title=Fork pull request::"));
    if explains {
        return Vec::new();
    }
    vec![Problem::at(
        CI,
        "ci-result does not first explain the failure of a fork's pull request",
    )]
}

/// Every problem of the workflow, given its text, with the repository's other files.
fn problems(ci: &str) -> Vec<Problem> {
    let repo = meta::repo();
    let ci = parse(CI, ci);
    let warm_up = parse(WARM_UP, &repo.read(WARM_UP));
    let hooks = yaml::pre_commit_hooks(HOOKS, &parse(HOOKS, &repo.read(HOOKS)))
        .unwrap_or_else(|problem| panic!("{problem}"));
    let mut problems = WIRING.problems(&ci);
    problems.extend(GATES.skip_problems(&yaml::jobs(&ci), &hooks));
    problems.extend(AUDIT.problems(&ci));
    problems.extend(cache_problems(&[(CI, &ci)]));
    problems.extend(python_problems(&[(CI, &ci), (WARM_UP, &warm_up)]));
    problems.extend(fork_problems(&ci));
    problems
}

#[test]
fn the_workflow_skips_only_on_the_decision() {
    let problems = problems(&meta::repo().read(CI));
    assert!(problems.is_empty(), "{}", report(&problems));
}

/// Negative control: one alteration of the real workflow per check, each found for its own reason.
#[test]
fn the_checks_read_the_real_workflow() {
    let ci = meta::repo().read(CI);
    for (from, to, want) in [
        (
            "rust,web,credentials,image,e2e:code",
            "rust,credentials,image,e2e:code",
            "ci-result accepts the skips",
        ),
        (
            " && needs.credentials.outputs.pull == 'true'",
            "",
            "image does not run if:",
        ),
        (
            "SKIP: meta-tests,",
            "SKIP: meta-tests,cargo-nothing,",
            "skips cargo-nothing, which is no hook",
        ),
        (
            "run: make rust-deny-offline",
            "run: make rust-deny",
            "rust reads the advisories, which only audit may",
        ),
        (
            "shared-key: ci-static",
            "shared-key: ci-e2e",
            "the Rust cache ci-e2e has more than one writer",
        ),
        (
            " && matrix.browser == 'chromium'",
            "",
            "every leg of e2e's matrix saves the Rust cache ci-e2e",
        ),
        (
            "python-version: \"",
            "python-version: \"9",
            "Python is not one value",
        ),
        (
            "needs.credentials.outputs.pull == 'false'",
            "needs.credentials.outputs.pull == 'no'",
            "does not first explain the failure of a fork's pull request",
        ),
    ] {
        let altered = ci.replacen(from, to, 1);
        assert_ne!(altered, ci, "{from:?} is gone");
        let problems = strings(&problems(&altered));
        assert!(
            problems.iter().any(|problem| problem.contains(want)),
            "{from:?} -> {to:?}: {problems:#?}"
        );
    }
}

fn parse_rules(content: &str) -> ChangeRules {
    ChangeRules::parse(RULES, content).unwrap_or_else(|problem| panic!("{problem}"))
}

#[test]
fn every_tracked_file_has_a_rule() {
    let repo = meta::repo();
    let content = repo.read(RULES);
    let rules = parse_rules(&content);
    let problems = rules.problems(&repo.tracked(&[]), AUDIT_INPUTS);
    assert!(problems.is_empty(), "{}", report(&problems));
    let (none, code, both): (&[Output], &[Output], &[Output]) =
        (&[], &[Output::Code], &[Output::Code, Output::Deps]);
    for (path, needed) in [
        ("docs/features/measurement.md", Some(none)),
        ("AGENTS.md", Some(none)),
        (".github/PULL_REQUEST_TEMPLATE.md", Some(none)),
        ("overrides/home.html", Some(none)),
        ("tools/docs/uv.lock", Some(none)),
        ("zensical.toml", Some(none)),
        (".ai-code-review.yaml", Some(none)),
        (".serena/memories/core.md", Some(none)),
        // A source file or a manifest keeps its checks wherever it is, and another kind of file
        // beside the site's tooling or the agents' settings is known to no rule.
        ("docs/example.rs", Some(code)),
        ("tools/docs/Cargo.toml", Some(both)),
        ("tools/docs/build.py", None),
        ("overrides/home.js", None),
        (".claude/hook.sh", None),
        ("docs/design_system/tokens.css", Some(code)),
        ("web/e2e/README.md", Some(code)),
        ("web/src/App.vue", Some(code)),
        ("deployments/docker/Dockerfile", Some(code)),
        ("web/vite.config.ts", Some(both)),
        ("something-new", None),
        ("new-directory/README.md", None),
    ] {
        assert_eq!(rules.outputs(path), needed, "{path}");
    }

    // Negative control: an npm input that is no audit input any more.
    let altered = content.replacen("code,deps  web/.npmrc", "code       web/.npmrc", 1);
    assert_ne!(altered, content, "the web/.npmrc rule is gone");
    assert_eq!(
        strings(&parse_rules(&altered).problems(&repo.tracked(&[]), AUDIT_INPUTS)).len(),
        1
    );
}

/// Every path a source file that a skippable job runs quotes (a test reading a document, as
/// `src/config/tests/load.rs` reads `docs/features/configuration.md`) classifies as code, so a
/// pull request that changes only that file still runs the job that reads it. A quoted path counts
/// when it is a tracked file's, from the root, or a Markdown one that holds a `/` or is a bare
/// upper-case root name such as `"README.md"`; a lower-case bare name is a file a test writes
/// (`"report.md"`). The check cannot see a path built from parts (`join("docs").join("x.md")`, a
/// variable, a template literal), one that holds a space, or a directory a source lists: such a
/// reader needs its `code` rule written by hand.
#[test]
fn files_the_code_reads_are_code() {
    let repo = meta::repo();
    let tracked: BTreeSet<String> = repo.tracked(&[]).into_iter().collect();
    let mut files = vec!["build.rs".to_owned()];
    // The configuration of Vite, ESLint and Playwright, which the web, image and e2e jobs run.
    files.extend(repo.tracked_or_new(&[":(glob)web/*.ts"]));
    for (directory, suffixes) in [
        ("src", &[".rs"][..]),
        ("tests", &[".rs"][..]),
        ("testenv", &[".rs"][..]),
        ("scripts", &[".sh", ".mjs"][..]),
        ("web/src", &[".ts", ".vue"][..]),
        ("web/e2e", &[".ts"][..]),
        ("web/parity", &[".ts"][..]),
        ("web/screenshots", &[".ts"][..]),
        ("web/harness", &[".ts"][..]),
    ] {
        let found = repo.files_under(directory, suffixes);
        assert!(!found.is_empty(), "no source file under {directory}");
        files.extend(found);
    }
    let sources = repo.read_all(&files);
    let read = |sources: &[(String, String)]| -> Vec<(String, String)> {
        sources
            .iter()
            .flat_map(|(path, text)| {
                quoted_files(text, &tracked)
                    .into_iter()
                    .map(|document| (path.clone(), document))
            })
            .collect()
    };
    let documents = read(&sources);
    for known in [
        "README.md",
        "docs/features/configuration.md",
        "docs/features/security.md",
        "web/package.json",
    ] {
        assert!(
            documents.iter().any(|(_, document)| document == known),
            "no source file quotes {known}; the scan finds nothing, or the rules are stale"
        );
    }
    let missed = |content: &str, documents: &[(String, String)]| -> Vec<String> {
        let rules = parse_rules(content);
        documents
            .iter()
            .filter(|(_, document)| {
                rules
                    .outputs(document)
                    .is_some_and(|outputs| !outputs.contains(&Output::Code))
            })
            .map(|(path, document)| format!("{path} reads {document}"))
            .collect()
    };
    let content = repo.read(RULES);
    let found = missed(&content, &documents);
    assert!(
        found.is_empty(),
        "{RULES} gives these files no code, so a change to one alone would skip the job that \
         reads it; give each a code rule there:\n{}",
        found.join("\n")
    );

    // Negative control: without its rule, a document a Rust test reads is documentation, and a file
    // of another kind is found too.
    for (from, to) in [
        ("code       docs/features/security.md\n", ""),
        ("code,deps  web/package.json\n", "none  web/package.json\n"),
    ] {
        let altered = content.replacen(from, to, 1);
        assert_ne!(altered, content, "{from:?} is gone");
        assert!(
            !missed(&altered, &documents).is_empty(),
            "the scan misses {from:?}"
        );
    }

    // Negative control: a real source of each kind altered to read a file no rule gives code: a
    // configuration at the root of web/, a format string after the crate's directory, a path that
    // follows a string with a space, and an import with a query.
    for (source, from, to, want) in [
        (
            "web/vite.config.ts",
            "new URL('design/', import.meta.url)",
            "new URL('../docs/credits.md', import.meta.url)",
            "web/vite.config.ts reads docs/credits.md",
        ),
        (
            "tests/process_mode.rs",
            "{}/src/command/testdata/empty.yaml",
            "{}/zensical.toml",
            "tests/process_mode.rs reads zensical.toml",
        ),
        (
            "tests/process_mode.rs",
            "fn child() -> ExitCode {",
            "fn child() -> ExitCode {\n    root().expect(\"a root\").join(\"docs/credits.md\");",
            "tests/process_mode.rs reads docs/credits.md",
        ),
        (
            "web/src/main.ts",
            "import ",
            "import credits from '../../docs/credits.md?raw'\nimport ",
            "web/src/main.ts reads docs/credits.md",
        ),
    ] {
        let mut sources = sources.clone();
        let (_, text) = sources
            .iter_mut()
            .find(|(path, _)| path == source)
            .unwrap_or_else(|| panic!("the scan leaves out {source}"));
        let altered = text.replacen(from, to, 1);
        assert_ne!(altered, *text, "{from:?} is gone from {source}");
        *text = altered;
        assert_eq!(missed(&content, &read(&sources)), [want]);
    }
}

/// The files a source's `text` quotes, as `files_the_code_reads_are_code` counts them: without a
/// format string's leading placeholder (`"{}/README.md"`), an import's query (`'./a.md?raw'`) and
/// the steps up to the root.
fn quoted_files(text: &str, tracked: &BTreeSet<String>) -> Vec<String> {
    let quoted = pattern(r#"["'](?:\{\w*\})?([^"'\s?]+)(?:\?[^"'\s]*)?["']"#);
    let markdown = pattern(r"^([^/]*/.*|[A-Z][A-Z0-9_-]*)\.md$");
    let steps = pattern(r"^(?:\.{0,2}/)+");
    let mut files = Vec::new();
    let mut position = 0;
    while let Some(capture) = quoted.captures_at(text, position) {
        // The next search starts at the closing quote, not after it: the match can be the code
        // between two strings, whose closing quote opens the second.
        position = capture.get(0).map_or(text.len(), |whole| whole.end() - 1);
        let document = steps.replace(&capture[1], "").into_owned();
        if tracked.contains(&document) || markdown.is_match(&capture[1]) {
            files.push(document);
        }
    }
    files
}

fn pattern(text: &str) -> Regex {
    Regex::new(text).unwrap_or_else(|error| panic!("pattern: {error}"))
}

/// The file or directory `relative` names from the directory `base`, as a path from the root;
/// `None` when it leaves the repository.
fn resolve(base: &str, relative: &str) -> Option<String> {
    let mut parts: Vec<&str> = Vec::new();
    for part in base.split('/').chain(relative.split('/')) {
        match part {
            "" | "." => {}
            ".." => {
                parts.pop()?;
            }
            name => parts.push(name),
        }
    }
    Some(parts.join("/"))
}

/// What the Rust source `path` embeds when it is compiled, as paths from the root: a literal is
/// relative to the source's directory, one after `CARGO_MANIFEST_DIR` to its crate's. An argument
/// of another form is an `Err` with the text of the call, for this cannot tell what it embeds.
fn embedded(path: &str, text: &str) -> Vec<Result<String, String>> {
    let call = pattern(r"\b(include|include_str|include_bytes|include_dir)!\s*[(\[{]\s*");
    let literal = pattern(r#"^"(\$CARGO_MANIFEST_DIR/)?([^"\\$]+)"\s*,?\s*[)\]}]"#);
    let manifest = pattern(
        r#"^concat!\s*\(\s*env!\s*\(\s*"CARGO_MANIFEST_DIR"\s*\)\s*,\s*"/([^"\\]+)"\s*,?\s*\)\s*,?\s*[)\]}]"#,
    );
    let package = ["meta", "testenv"]
        .into_iter()
        .find(|member| path.starts_with(&format!("{member}/")))
        .unwrap_or("");
    let directory = path.rsplit_once('/').map_or("", |(directory, _)| directory);
    call.captures_iter(text)
        .map(|found| {
            let argument = found.get(0).map_or("", |whole| &text[whole.end()..]);
            let target = if let Some(parts) = manifest.captures(argument) {
                resolve(package, &parts[1])
            } else if let Some(parts) = literal.captures(argument) {
                match (parts.get(1), &found[1]) {
                    (Some(_), "include_dir") => resolve(package, &parts[2]),
                    (None, "include" | "include_str" | "include_bytes") => {
                        resolve(directory, &parts[2])
                    }
                    _ => None,
                }
            } else {
                None
            };
            target.ok_or_else(|| {
                let line = argument.lines().next().unwrap_or_default();
                format!("{}{line}", &found[0])
            })
        })
        .collect()
}

/// A file the code embeds is code: the rust, image and e2e jobs compile it into what they test, so
/// no rule may let a change to it skip them. Every Rust source of the repository counts, and a call
/// whose argument cannot be resolved is a problem, never ignored.
#[test]
fn files_the_code_embeds_are_code() {
    let repo = meta::repo();
    let tracked = repo.tracked(&[]);
    let sources = repo.read_all(&repo.tracked_or_new(&["*.rs"]));
    let problems = |content: &str, sources: &[(String, String)]| -> Vec<String> {
        let rules = parse_rules(content);
        let skippable = |file: &str| {
            rules
                .outputs(file)
                .is_some_and(|outputs| !outputs.contains(&Output::Code))
        };
        let mut problems = Vec::new();
        for (path, text) in sources {
            for target in embedded(path, text) {
                match target {
                    Err(call) => problems.push(format!("{path}: cannot resolve {call}")),
                    // A directory is embedded with every file under it.
                    Ok(target) => {
                        let inside = format!("{target}/");
                        if skippable(&target)
                            || tracked
                                .iter()
                                .any(|file| file.starts_with(&inside) && skippable(file))
                        {
                            problems.push(format!("{path} embeds {target}"));
                        }
                    }
                }
            }
        }
        problems
    };
    let targets: BTreeSet<String> = sources
        .iter()
        .flat_map(|(path, text)| embedded(path, text))
        .flatten()
        .collect();
    for known in [
        "api/openapi.yaml",
        "testenv/src/harness/testdata/report.json",
        "web/dist",
    ] {
        assert!(targets.contains(known), "no source embeds {known}");
    }
    let content = repo.read(RULES);
    let found = problems(&content, &sources);
    assert!(
        found.is_empty(),
        "{RULES} must give every embedded file code:\n{}",
        found.join("\n")
    );

    // Negative controls: an embedded file and a file of an embedded directory marked as skippable,
    // then real calls altered to embed a document, by either form, and to name no literal.
    for (rule, want) in [
        (
            "none  api/*\n",
            "src/server/tests/openapi.rs embeds api/openapi.yaml",
        ),
        ("none  web/dist/.gitkeep\n", "src/web.rs embeds web/dist"),
    ] {
        let found = problems(&format!("{rule}{content}"), &sources);
        assert!(found.iter().any(|problem| problem == want), "{found:#?}");
    }
    let source = "src/server/tests/openapi.rs";
    let text = repo.read(source);
    let real = r#""../../../api/openapi.yaml""#;
    for (argument, want) in [
        (
            r#""../../../docs/credits.md""#,
            "src/server/tests/openapi.rs embeds docs/credits.md",
        ),
        (
            r#"concat!(env!("CARGO_MANIFEST_DIR"), "/docs/credits.md")"#,
            "src/server/tests/openapi.rs embeds docs/credits.md",
        ),
        ("DOCUMENT", "src/server/tests/openapi.rs: cannot resolve "),
        (
            r#""../../../../outside.md""#,
            "src/server/tests/openapi.rs: cannot resolve ",
        ),
    ] {
        let altered = text.replacen(real, argument, 1);
        assert_ne!(altered, text, "{real} is gone from {source}");
        let found = problems(&content, &[(source.to_owned(), altered)]);
        assert!(
            found.len() == 1 && found[0].starts_with(want),
            "{argument}: {found:#?}"
        );
    }
}
