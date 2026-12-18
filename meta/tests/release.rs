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
// Adapted from swarm-scheduler-exporter/meta/tests/release.rs at f373927, MIT, Copyright (c) 2026 Roberto Leinardi

//! What keeps the release's write access away from a build: `release.yaml` builds the SPA and the
//! binaries in a job that can write nothing and holds no secret, and the one job that publishes
//! runs no build of its own, nor does a script it runs. A build runs the dependencies' install
//! scripts, build scripts and procedural macros, so whatever they carry would otherwise hold the
//! release's token, its OIDC identity and its registry logins.
//!
//! The rules are rust-common's `repo_meta::release`, which holds their negative controls: the
//! split of the build from the publisher, the conditions, the last checks before publishing, the
//! scan of the scripts a privileged job runs, and the hand-over of the binaries from
//! `release-mode`'s plan, run as the workflow writes it in every state a run can publish from.
//! This file runs them on the live workflow with BitGauge's settings, beside its own reading of
//! the toolchains, whose steps are run as they are written (which needs `jq`).

use std::path::Path;

use repo_meta::release::{Assembly, ConditionModel, ReleaseSplit};
use repo_meta::report;
use repo_meta::scratch::ScratchRepo;
use repo_meta::yaml::{self, Value};

const RELEASE_WORKFLOW: &str = ".github/workflows/release.yaml";
/// The job that publishes.
const PUBLISHER: &str = "release";
const BINARY: &str = "bitgauge";

/// The step the toolchain rule reads by name.
const TOOLCHAINS: &str = "Read the toolchains";

/// BitGauge's release: every run needs every job, so no condition but the publisher's, and the
/// publisher sets up no toolchain.
const SPLIT: ReleaseSplit<'static> = ReleaseSplit {
    file: RELEASE_WORKFLOW,
    build: "build",
    build_command: "make rust-release-binaries ",
    publisher: PUBLISHER,
    gates: &["guard", "ci-green"],
    download: "Download the built binaries",
    audit_job: "audit",
    audit_wait: "Require the audit to have passed",
    tag_gate: "Gate the tag",
    tag_gate_pushes: false,
    extra_build_actions: &[],
    extra_tool_text: &[],
    extra_publish_commands: &["\"docker://$LOCAL_IMAGE@$DIGEST\" \"docker://$IMAGE_REPO@$DIGEST\""],
    conditions: ConditionModel::OnlyPublisher,
    publisher_toolchain: false,
};

fn release() -> Value {
    yaml::parse(RELEASE_WORKFLOW, &meta::repo().read(RELEASE_WORKFLOW))
        .unwrap_or_else(|problem| panic!("{problem}"))
}

fn steps(job: &Value) -> &[Value] {
    job["steps"].as_array().map_or(&[], Vec::as_slice)
}

fn name_of(step: &Value) -> &str {
    step["name"].as_str().unwrap_or("a step with no name")
}

/// Where the step `name` is in the job `job` of `workflow`.
fn position(workflow: &Value, job: &str, name: &str) -> usize {
    steps(&workflow["jobs"][job])
        .iter()
        .position(|step| name_of(step) == name)
        .unwrap_or_else(|| panic!("the {job} job has no step {name:?}"))
}

#[test]
fn no_privileged_job_builds() {
    let problems = SPLIT.problems(&release());
    assert!(problems.is_empty(), "{}", report(&problems));
}

/// The repository scripts a privileged job runs build nothing either.
#[test]
fn no_script_a_privileged_job_runs_builds() {
    let read = |file: &str| meta::repo().try_read(file).ok();
    let problems = SPLIT.script_scan_problems(&release(), &read, &[]);
    assert!(problems.is_empty(), "{}", report(&problems));
}

/// The binaries are assembled from `release-mode`'s plan in every state a run can publish from:
/// a fresh release, a recovery that rebuilds one platform, whose other published binary wins, and
/// one that rebuilds nothing, however the build job ended; a binary the build did not hand over,
/// and a published `checksums.txt` that differs, stop the run.
#[test]
fn every_recoverable_state_assembles_the_binaries() {
    let workflow = release();
    let assets = ["amd64", "arm64"].map(|arch| format!("{BINARY}-linux-{arch}"));
    let entries = ["amd64", "arm64"].map(|arch| format!("{BINARY}@linux/{arch}"));
    let assembly = Assembly {
        workflow: &workflow,
        split: &SPLIT,
        record: "Record the sha256 of each binary",
        assemble: "Assemble the release binaries",
        assets: &assets.each_ref().map(String::as_str),
        settings: &["APP_NAME", "PLATFORMS"],
    };
    let problems = assembly.plan_problems(&entries.each_ref().map(String::as_str));
    assert!(problems.is_empty(), "{}", report(&problems));
}

const TAG: &str = "v1.2.3";
const BUILT_WITH: &str = "Rust: 1.98.1\nNode: v24.24.0\n";
/// Another Node patch of the same major: what the tag of an earlier run may record.
const TAGGED_WITH: &str = "Rust: 1.98.1\nNode: v24.23.1\n";

/// Runs the step of the real workflow that reads the toolchains, after a build that ended
/// `build_result` and handed over `built_with`, on a clone whose tag (a recovery's) has
/// `annotation`: whether it succeeded, its output, and the `lines` it passes on.
fn read_toolchains(
    build_result: &str,
    built_with: &str,
    annotation: Option<&str>,
) -> (bool, String, Option<String>) {
    let workflow = release();
    let script =
        steps(&workflow["jobs"][PUBLISHER])[position(&workflow, PUBLISHER, TOOLCHAINS)]["run"]
            .as_str()
            .unwrap_or_else(|| panic!("{TOOLCHAINS:?} runs nothing"))
            .to_owned();
    let dir = ScratchRepo::new();
    dir.write("file", "content\n");
    dir.git(&["add", "file"]);
    dir.git(&["commit", "-q", "-m", "scratch"]);
    if let Some(annotation) = annotation {
        dir.git(&["tag", "-a", TAG, "-m", annotation]);
    }
    dir.write(
        "read.sh",
        &format!(
            "export GITHUB_OUTPUT=output LC_ALL=C TAG={TAG} RECOVERY={} BUILD_RESULT={build_result} \
             BUILT_WITH='{}'\n{script}",
            annotation.is_some(),
            built_with.trim_end(),
        ),
    );
    let (passed, output) = dir.run(Path::new("bash"), &["read.sh"]);
    let lines = passed.then(|| {
        dir.read("output")
            .strip_prefix("lines<<EOF\n")
            .and_then(|text| text.strip_suffix("EOF\n"))
            .unwrap_or_else(|| panic!("the output is not one lines value"))
            .to_owned()
    });
    (passed, output, lines)
}

/// The toolchains are the build job's, and a recovery whose build did not succeed takes its tag's,
/// so one that rebuilds nothing still finishes.
#[test]
fn the_toolchains_are_the_ones_that_built_the_binaries() {
    let annotation = format!("{BINARY} {TAG}\n\n{TAGGED_WITH}");
    for (build_result, built_with, tag, want) in [
        ("success", BUILT_WITH, None, BUILT_WITH),
        // release-mode refuses the tag when it records others.
        ("success", BUILT_WITH, Some(annotation.as_str()), BUILT_WITH),
        ("failure", "", Some(annotation.as_str()), TAGGED_WITH),
        ("cancelled", "", Some(annotation.as_str()), TAGGED_WITH),
        ("skipped", "", Some(annotation.as_str()), TAGGED_WITH),
        // What a failed build recorded before it failed built nothing.
        (
            "failure",
            BUILT_WITH,
            Some(annotation.as_str()),
            TAGGED_WITH,
        ),
    ] {
        let (passed, output, lines) = read_toolchains(build_result, built_with, tag);
        assert!(passed, "{build_result}: {output}");
        assert_eq!(lines.as_deref(), Some(want), "{build_result}");
    }
}

/// The negative control: a fresh release without a build, a build that recorded too little, and a
/// tag that records no toolchain stop the run.
#[test]
fn toolchains_nobody_recorded_are_refused() {
    for (build_result, built_with, tag, want) in [
        ("failure", BUILT_WITH, None, "there are no binaries"),
        ("skipped", "", None, "there are no binaries"),
        ("success", "", None, "The toolchains are not"),
        ("success", "Rust: 1.98.1\n", None, "The toolchains are not"),
        (
            "success",
            "Rust: 1.98.1\nNode: v24\n",
            None,
            "The toolchains are not",
        ),
        (
            "failure",
            "",
            Some("made by hand"),
            "The toolchains are not",
        ),
    ] {
        let (passed, output, _) = read_toolchains(build_result, built_with, tag);
        assert!(!passed, "{build_result} {built_with:?} passed: {output}");
        assert!(output.contains(want), "{want}: {output}");
    }
}
