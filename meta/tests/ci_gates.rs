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

//! The two scripts that decide which CI jobs a run needs (AGENTS.md, No gate passes on nothing),
//! run on tables: `scripts/ci-changes.sh`, the `changes` job's classifier, and
//! `scripts/ci-result.sh`, `ci-result`'s decision. A skip is a gate that checks nothing, so the
//! logic that allows one is tested like any other gate. Both scripts run under bash; the second
//! needs jq, as on the runner.

use std::io::Write as _;
use std::process::{Command, Stdio};

use regex::Regex;
use serde_json::{Map, Value, json};

/// What `ci-changes.sh` prints for `paths`, each ended by a NUL as `git diff -z` ends them:
/// `(code, deps)`.
fn classify(paths: &[&str]) -> (bool, bool) {
    let script = meta::repo().path("scripts/ci-changes.sh");
    let mut child = Command::new("bash")
        .arg(&script)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .unwrap_or_else(|error| panic!("run {}: {error}", script.display()));
    let mut stdin = child
        .stdin
        .take()
        .unwrap_or_else(|| panic!("no stdin for {}", script.display()));
    for path in paths {
        write!(stdin, "{path}\0").unwrap_or_else(|error| panic!("write {path}: {error}"));
    }
    drop(stdin);
    let output = child
        .wait_with_output()
        .unwrap_or_else(|error| panic!("wait for {}: {error}", script.display()));
    let stdout = String::from_utf8_lossy(&output.stdout);
    assert!(
        output.status.success(),
        "ci-changes.sh failed on {paths:?}: {}{}",
        stdout,
        String::from_utf8_lossy(&output.stderr)
    );
    let flag = |name: &str| match stdout
        .lines()
        .find_map(|line| line.strip_prefix(&format!("{name}=")))
    {
        Some("true") => true,
        Some("false") => false,
        other => panic!("ci-changes.sh printed {name}={other:?} for {paths:?}:\n{stdout}"),
    };
    (flag("code"), flag("deps"))
}

#[test]
fn the_classifier_runs_code_jobs_unless_only_documentation_changed() {
    for (name, paths, code, deps) in [
        (
            "documentation only",
            &[
                "docs/features/measurement.md",
                "docs/internal/release.md",
                "AGENTS.md",
            ][..],
            false,
            false,
        ),
        (
            "documentation with characters git would quote",
            &["docs/internal/qa/naïve \"notes\".md"][..],
            false,
            false,
        ),
        (
            "the other documentation",
            &[
                ".agents/skills/qa-round/SKILL.md",
                ".github/PULL_REQUEST_TEMPLATE.md",
                "LICENSE",
                "docs/assets/favicon.svg",
            ][..],
            false,
            false,
        ),
        (
            "documentation and one Rust file",
            &["docs/features/measurement.md", "src/main.rs"][..],
            true,
            false,
        ),
        (
            "a source file moved into docs/, both ends listed",
            &["web/src/lib/links.ts", "docs/internal/links.ts"][..],
            true,
            false,
        ),
        ("a deletion", &["scripts/idle-measure.sh"][..], true, false),
        ("an unknown path", &["something-new"][..], true, true),
        (
            "an unknown web file",
            &["web/vite.config.ts"][..],
            true,
            true,
        ),
        (
            "Markdown below an unknown folder",
            &["web/e2e/README.md"][..],
            true,
            false,
        ),
        (
            "the design snapshot",
            &["docs/design_system/tokens.css"][..],
            true,
            false,
        ),
        (
            "a document a Rust test reads",
            &["docs/features/configuration.md"][..],
            true,
            false,
        ),
        ("no path at all", &[][..], true, true),
        ("an empty line only", &[""][..], true, true),
    ] {
        assert_eq!(classify(paths), (code, deps), "{name}: {paths:?}");
    }
}

#[test]
fn the_classifier_runs_the_audit_when_its_inputs_or_an_unknown_path_change() {
    for (name, paths, code, deps) in [
        ("the lockfile only", &["Cargo.lock"][..], true, true),
        (
            "the web lockfile",
            &["web/package-lock.json"][..],
            true,
            true,
        ),
        ("a member manifest", &["meta/Cargo.toml"][..], true, true),
        (
            "a cargo-deny config",
            &["deny-shipped.toml"][..],
            true,
            true,
        ),
        ("the audit target", &[".mk/audit-deps.mk"][..], true, true),
        ("the rust-deny target", &[".mk/rust.mk"][..], true, true),
        ("another make fragment", &[".mk/e2e.mk"][..], true, true),
        ("the Makefile", &["Makefile"][..], true, true),
        (
            "the mk-common bootstrap",
            &["scripts/bootstrap-mk-common.sh"][..],
            true,
            true,
        ),
        ("the toolchain", &["rust-toolchain.toml"][..], true, true),
        ("the npm configuration", &["web/.npmrc"][..], true, true),
        (
            "code the audit does not read",
            &[
                "src/main.rs",
                "web/src/App.vue",
                "testenv/src/lib.rs",
                "scripts/image-test.sh",
            ][..],
            true,
            false,
        ),
        (
            "this workflow",
            &[".github/workflows/ci.yaml"][..],
            true,
            true,
        ),
    ] {
        assert_eq!(classify(paths), (code, deps), "{name}: {paths:?}");
    }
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
            "no source file quotes {known}; the scan finds nothing, or the classifier's list is stale"
        );
    }
    let missed: Vec<String> = documents
        .iter()
        .filter(|(_, document)| !classify(&[document.as_str()]).0)
        .map(|(path, document)| format!("{path} reads {document}"))
        .collect();
    assert!(
        missed.is_empty(),
        "ci-changes.sh classifies these documents as documentation, so a change to one alone would \
         skip the job that reads it; list them as code there:\n{}",
        missed.join("\n")
    );
}

/// The jobs `ci-result` needs, beside `changes`.
const JOBS: [&str; 9] = [
    "pre-commit-all",
    "conventional-commits",
    "repo-gates",
    "rust",
    "audit",
    "web",
    "credentials",
    "image",
    "e2e",
];

/// A needs context: every job succeeded, `changes` with `code` and `deps`, `credentials` with
/// `pull=true`.
fn needs(code: &str, deps: &str) -> Map<String, Value> {
    let mut needs = Map::new();
    needs.insert(
        "changes".to_owned(),
        json!({"result": "success", "outputs": {"code": code, "deps": deps}}),
    );
    for job in JOBS {
        needs.insert(job.to_owned(), json!({"result": "success", "outputs": {}}));
    }
    needs.insert(
        "credentials".to_owned(),
        json!({"result": "success", "outputs": {"pull": "true"}}),
    );
    needs
}

/// `needs` with each of `jobs` given `result` and no outputs.
fn with(mut needs: Map<String, Value>, jobs: &[&str], result: &str) -> Map<String, Value> {
    for job in jobs {
        needs.insert((*job).to_owned(), json!({"result": result, "outputs": {}}));
    }
    needs
}

/// Whether `ci-result.sh` passes `needs` on `event`, and what it printed.
fn aggregate(needs: &Map<String, Value>, event: &str) -> (bool, String) {
    let script = meta::repo().path("scripts/ci-result.sh");
    let output = Command::new("bash")
        .arg(&script)
        .env("NEEDS", Value::Object(needs.clone()).to_string())
        .env("EVENT", event)
        .output()
        .unwrap_or_else(|error| panic!("run {}: {error}", script.display()));
    let printed = format!(
        "{}{}",
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
    (output.status.success(), printed)
}

const CODE_JOBS: [&str; 5] = ["rust", "web", "credentials", "image", "e2e"];

/// `needs` of a fork pull request: no dhi.io credentials, so image skipped, and audit skipped.
fn fork(code: &str) -> Map<String, Value> {
    let skipped: &[&str] = if code == "true" {
        &["audit", "image"]
    } else {
        &["audit", "rust", "web", "credentials", "image", "e2e"]
    };
    let mut needs = with(needs(code, "false"), skipped, "skipped");
    if code == "true" {
        needs.insert(
            "credentials".to_owned(),
            json!({"result": "success", "outputs": {"pull": "false"}}),
        );
    }
    needs
}

/// Asserts that `ci-result.sh` passes or fails each case.
fn check(cases: Vec<(&str, Map<String, Value>, &str)>, expected: bool) {
    for (name, needs, event) in cases {
        let (passed, printed) = aggregate(&needs, event);
        assert_eq!(passed, expected, "{name} ({event}):\n{printed}");
    }
}

#[test]
fn ci_result_passes_the_skips_the_run_asked_for() {
    check(
        vec![
            ("every job succeeded", needs("true", "true"), "pull_request"),
            (
                "documentation only: the code jobs and audit skipped",
                with(
                    with(needs("false", "false"), &CODE_JOBS, "skipped"),
                    &["audit"],
                    "skipped",
                ),
                "pull_request",
            ),
            (
                "no dependency change: audit skipped",
                with(needs("true", "false"), &["audit"], "skipped"),
                "pull_request",
            ),
            (
                "a push: audit and conventional-commits skipped",
                with(
                    needs("true", "false"),
                    &["audit", "conventional-commits"],
                    "skipped",
                ),
                "push",
            ),
            (
                "a fork pull request changing only documentation",
                fork("false"),
                "pull_request",
            ),
        ],
        true,
    );
}

#[test]
fn ci_result_fails_every_other_skip_and_every_failure() {
    let mut no_outputs = needs("true", "true");
    no_outputs.insert(
        "changes".to_owned(),
        json!({"result": "success", "outputs": {}}),
    );
    check(
        vec![
            (
                "a code change with the code jobs skipped",
                with(needs("true", "false"), &CODE_JOBS, "skipped"),
                "pull_request",
            ),
            (
                "a dependency change with audit skipped",
                with(needs("true", "true"), &["audit"], "skipped"),
                "pull_request",
            ),
            (
                "a pull request with conventional-commits skipped",
                with(needs("true", "true"), &["conventional-commits"], "skipped"),
                "pull_request",
            ),
            (
                "pre-commit-all skipped, which no run allows",
                with(needs("false", "false"), &["pre-commit-all"], "skipped"),
                "pull_request",
            ),
            (
                "a failure",
                with(needs("true", "true"), &["e2e"], "failure"),
                "pull_request",
            ),
            (
                "a failure in a job a documentation change may skip",
                with(needs("false", "false"), &["rust"], "failure"),
                "pull_request",
            ),
            (
                "a cancellation",
                with(needs("true", "true"), &["image"], "cancelled"),
                "push",
            ),
            (
                "changes failed",
                with(
                    with(needs("false", "false"), &CODE_JOBS, "skipped"),
                    &["changes"],
                    "failure",
                ),
                "pull_request",
            ),
            ("changes left no outputs", no_outputs, "pull_request"),
            (
                "a fork pull request changing code",
                fork("true"),
                "pull_request",
            ),
        ],
        false,
    );
    let (_, printed) = aggregate(&fork("true"), "pull_request");
    assert!(
        printed.contains("title=Fork pull request"),
        "a fork pull request fails with its reason:\n{printed}"
    );
}
