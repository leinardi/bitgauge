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
//! BitGauge's own are the documents its code reads, and the reason a fork's pull request fails.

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

/// Every Markdown path a source file that a skippable job runs quotes (a test reading a
/// document, as `src/config/tests/load.rs` reads `docs/features/configuration.md`) classifies
/// as code, so a pull request that changes only that document still runs the job that reads it.
/// A quoted path counts when it holds a `/` or is a bare upper-case root name such as
/// `"README.md"`; a lower-case bare name is a file a test writes (`"report.md"`).
#[test]
fn documents_the_code_reads_are_code() {
    let repo = meta::repo();
    let quoted = Regex::new(r#"["']([^"'\s]*/[^"'\s]*\.md|[A-Z][A-Z0-9_-]*\.md)["']"#)
        .unwrap_or_else(|error| panic!("pattern: {error}"));
    let mut files = vec!["build.rs".to_owned()];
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
    let mut documents = Vec::new();
    for (path, text) in repo.read_all(&files) {
        for capture in quoted.captures_iter(&text) {
            let mut document = &capture[1];
            loop {
                let trimmed = document
                    .trim_start_matches('/')
                    .trim_start_matches("./")
                    .trim_start_matches("../");
                if trimmed == document {
                    break;
                }
                document = trimmed;
            }
            documents.push((path.clone(), document.to_owned()));
        }
    }
    for known in [
        "README.md",
        "docs/features/configuration.md",
        "docs/features/security.md",
    ] {
        assert!(
            documents.iter().any(|(_, document)| document == known),
            "no source file quotes {known}; the scan finds nothing, or the rules are stale"
        );
    }
    let missed = |content: &str| -> Vec<String> {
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
    let found = missed(&content);
    assert!(
        found.is_empty(),
        "{RULES} gives these documents no code, so a change to one alone would skip the job that \
         reads it; give each a code rule there:\n{}",
        found.join("\n")
    );

    // Negative control: without its rule, a document a Rust test reads is documentation.
    let rule = "code       docs/features/security.md\n";
    let altered = content.replacen(rule, "", 1);
    assert_ne!(altered, content, "{rule:?} is gone");
    assert!(!missed(&altered).is_empty(), "the scan misses {rule:?}");
}
