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

//! What `make build`, `make run` and `make e2e` build, and what `make web-build` writes.
//!
//! `make build` leaves the release binary in dist, the one `make e2e` and its fixtures start, and
//! `make run` builds one of its own into `dist/run`, in a quick local profile. `web-build` syncs only
//! what changed into the dist the binary embeds.
//!
//! The facts come from make: dry runs of the goals, and real runs of `web-build` on scratch
//! directories, with npm replaced by a probe that writes a made-up SPA. Each rule is also run on
//! input built to break it.

use std::fs;
use std::os::unix::fs::PermissionsExt as _;
use std::path::Path;
use std::process::{Command, Output};
use std::time::{Duration, SystemTime};

/// Runs make in the repository with `arguments`, outside any make that runs this test.
fn make(arguments: &[&str], environment: &[(&str, &Path)]) -> Output {
    let mut command = Command::new("make");
    command
        .current_dir(meta::repo().path("."))
        .arg("--no-print-directory")
        .args(arguments);
    for name in [
        "MAKEFLAGS",
        "MFLAGS",
        "MAKELEVEL",
        "MAKEOVERRIDES",
        "BIN",
        "BIN_NAME",
        "RUN_DIST_DIR",
        "RUN_DIST_PROFILE",
        "RUST_DIST_PROFILE",
        "WEB_DIR",
        "WEB_DIST_STAGING",
    ] {
        command.env_remove(name);
    }
    command
        .envs(environment.iter().copied())
        .output()
        .unwrap_or_else(|error| panic!("run make {arguments:?}: {error}"))
}

fn stdout_of(arguments: &[&str], output: &Output) -> String {
    let stdout = String::from_utf8_lossy(&output.stdout).into_owned();
    assert!(
        output.status.success(),
        "make {arguments:?} failed: {}\n{stdout}\n{}",
        output.status,
        String::from_utf8_lossy(&output.stderr)
    );
    stdout
}

/// A dry run of the goals, with nothing read from cargo and fixed output paths. It still runs the
/// makes its recipes start, so it prints each cargo build and each copy into a dist directory.
fn dry_run(arguments: &[&str]) -> String {
    dry_run_with(arguments, &[])
}

/// [`dry_run`] with `environment` added to make's.
fn dry_run_with(arguments: &[&str], environment: &[(&str, &Path)]) -> String {
    let mut all = vec![
        "-n",
        "CARGO=cargo",
        "RUST_TARGET_DIR=/scratch/target",
        "DIST_DIR=/scratch/dist",
    ];
    all.extend_from_slice(arguments);
    stdout_of(&all, &make(&all, environment))
}

/// The builds of a dry run, sorted: each cargo build as `<profile flag> <binary>`, and each copy of
/// a binary as printed.
fn builds_in(recipe: &str) -> Vec<String> {
    let mut found: Vec<String> = recipe
        .lines()
        .filter_map(|line| {
            if line.starts_with("cp ") {
                return Some(line.to_owned());
            }
            let (_, build) = line.split_once(" cargo build ")?;
            Some(build.replace(" --locked --bin", ""))
        })
        .collect();
    found.sort();
    found
}

/// What building the binary in a profile into a directory prints, as [`builds_in`] reads it.
fn build_of(flag: &str, profile: &str, directory: &str) -> Vec<String> {
    let mut wanted = vec![
        format!("{flag} \"bitgauge\""),
        format!("cp \"/scratch/target/{profile}/bitgauge\" \"{directory}/bitgauge\""),
    ];
    wanted.sort();
    wanted
}

/// What `make run` builds.
fn local_build() -> Vec<String> {
    build_of(
        "--profile \"dist-local\"",
        "dist-local",
        "/scratch/dist/run",
    )
}

/// What `make build` builds.
fn release_build() -> Vec<String> {
    build_of("--release", "release", "/scratch/dist")
}

/// What both build, sorted as [`builds_in`] sorts.
fn both_builds() -> Vec<String> {
    let mut both = local_build();
    both.extend(release_build());
    both.sort();
    both
}

/// `make run` builds the quick local profile into a directory of its own and serves that binary;
/// `make build` and `make e2e` build the release profile into dist, and e2e starts nothing of run's.
#[test]
fn run_builds_dist_local_and_build_and_e2e_build_release() {
    let run = dry_run(&["run"]);
    assert_eq!(builds_in(&run), local_build());
    // The copy would fail while another make run serves the old binary.
    let removed = run.find("rm -f \"/scratch/dist/run/bitgauge\"");
    assert!(removed.is_some() && removed < run.find("cp "), "{run}");
    assert!(
        run.contains("\"/scratch/dist/run/bitgauge\" serve"),
        "{run}"
    );

    assert_eq!(builds_in(&dry_run(&["build"])), release_build());

    let e2e = dry_run(&["e2e"]);
    assert_eq!(builds_in(&e2e), release_build());
    assert!(e2e.contains("/dist/bitgauge\" serve"), "{e2e}");
    assert!(!e2e.contains("/dist/run/"), "{e2e}");

    assert_eq!(
        builds_in(&dry_run(&["run", "RUN_DIST_PROFILE=release"])),
        build_of("--release", "release", "/scratch/dist/run")
    );
}

/// run's profile and directory reach no other goal of the same make, and the SPA they share is
/// built once.
#[test]
fn run_leaves_the_other_goals_their_profile() {
    let recipe = dry_run(&["build", "run"]);
    assert_eq!(builds_in(&recipe), both_builds());
    assert_eq!(recipe.matches(" run build -- ").count(), 1, "{recipe}");
    assert_eq!(builds_in(&dry_run(&["rust-dist", "run"])), both_builds());
}

/// A `RUST_DIST_PROFILE` the caller gives, on the command line or in the environment, is run's
/// profile too, and `RUN_DIST_PROFILE` wins over it, for run alone.
#[test]
fn run_takes_the_callers_profile() {
    let dev = build_of("--profile \"dev\"", "debug", "/scratch/dist/run");
    assert_eq!(builds_in(&dry_run(&["run", "RUST_DIST_PROFILE=dev"])), dev);
    assert_eq!(
        builds_in(&dry_run(&[
            "run",
            "RUST_DIST_PROFILE=release",
            "RUN_DIST_PROFILE=dev"
        ])),
        dev
    );
    let environment = [("RUST_DIST_PROFILE", Path::new("dev"))];
    assert_eq!(builds_in(&dry_run_with(&["run"], &environment)), dev);

    let mut mixed = dev;
    mixed.extend(release_build());
    mixed.sort();
    assert_eq!(
        builds_in(&dry_run(&["build", "run", "RUN_DIST_PROFILE=dev"])),
        mixed
    );
}

/// Control: a profile that does reach every goal, as one exported for run would, is seen.
#[test]
fn a_profile_that_reaches_every_goal_is_seen() {
    let recipe = dry_run(&["build", "run", "RUST_DIST_PROFILE=dist-local"]);
    assert_ne!(builds_in(&recipe), both_builds());
}

/// The probe npm: `npm --prefix <dir> run build [-- --outDir <out> --emptyOutDir]` empties the
/// output directory and writes the SPA in `PROBE_SPA` there, every file new, as vite build does.
const NPM_PROBE: &str = r#"#!/bin/sh
set -eu
web=$2
out=dist
shift 2
while [ "$#" -gt 0 ]; do
  if [ "$1" = --outDir ]; then out=$2; fi
  shift
done
rm -rf "$web/$out"
mkdir -p "$web/$out"
cp -r "$PROBE_SPA/." "$web/$out/"
"#;

fn write(path: &Path, content: &str) {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)
            .unwrap_or_else(|error| panic!("create {}: {error}", parent.display()));
    }
    fs::write(path, content).unwrap_or_else(|error| panic!("write {}: {error}", path.display()));
}

fn write_script(path: &Path, body: &str) {
    write(path, body);
    fs::set_permissions(path, fs::Permissions::from_mode(0o755))
        .unwrap_or_else(|error| panic!("chmod {}: {error}", path.display()));
}

/// The system's rsync, which a wrapper under test runs.
fn real_rsync() -> String {
    let output = Command::new("sh")
        .args(["-c", "command -v rsync"])
        .output()
        .unwrap_or_else(|error| panic!("look for rsync: {error}"));
    assert!(
        output.status.success(),
        "rsync is not on PATH: make web-build and this test need it (CONTRIBUTING.md)"
    );
    String::from_utf8_lossy(&output.stdout).trim().to_owned()
}

/// Runs the real `make web-build` on a scratch app: a new SPA (one file unchanged, one changed, one
/// added) over an embedded dist that also holds a stale file, all of it an hour old. `rsync` replaces
/// the rsync make finds, and `extra` is added to make's arguments. Returns what is wrong with the
/// dist it leaves.
fn sync_problems(rsync: Option<&str>, extra: &[&str]) -> Vec<String> {
    real_rsync();
    let scratch = tempfile::tempdir().unwrap_or_else(|error| panic!("scratch dir: {error}"));
    let (web, spa, bin) = (
        scratch.path().join("web"),
        scratch.path().join("spa"),
        scratch.path().join("bin"),
    );
    for name in [
        "package.json",
        "package-lock.json",
        "node_modules/.package-lock.json",
    ] {
        write(&web.join(name), "{}");
    }
    write_script(&bin.join("npm"), NPM_PROBE);
    if let Some(body) = rsync {
        write_script(&bin.join("rsync"), body);
    }
    for (name, content) in [
        ("same.js", "same"),
        ("index.html", "new"),
        ("added.js", "added"),
    ] {
        write(&spa.join(name), content);
    }
    let dist = web.join("dist");
    let hour_ago = SystemTime::now() - Duration::from_hours(1);
    for (name, content) in [
        ("same.js", "same"),
        ("index.html", "old"),
        ("stale.js", "stale"),
    ] {
        write(&dist.join(name), content);
        fs::File::options()
            .write(true)
            .open(dist.join(name))
            .and_then(|file| file.set_modified(hour_ago))
            .unwrap_or_else(|error| panic!("age {name}: {error}"));
    }

    let directory = format!("WEB_DIR={}", web.display());
    let mut arguments = vec![directory.as_str()];
    arguments.extend_from_slice(extra);
    arguments.push("web-build");
    // Checked before anything runs: a sync that named the checkout's dist would replace it.
    let dry = dry_run(&arguments);
    let checkout = meta::repo().path("web/dist");
    assert!(
        !dry.contains(&checkout.display().to_string()),
        "web-build of another WEB_DIR names this checkout's dist:\n{dry}"
    );
    let path = std::env::var("PATH").unwrap_or_else(|error| panic!("PATH: {error}"));
    let path = format!("{}:{path}", bin.display());
    let output = make(
        &arguments,
        &[("PATH", Path::new(&path)), ("PROBE_SPA", &spa)],
    );
    stdout_of(&arguments, &output);

    let mut problems = Vec::new();
    for (name, content) in [
        ("same.js", "same"),
        ("index.html", "new"),
        ("added.js", "added"),
    ] {
        let found = fs::read_to_string(dist.join(name)).unwrap_or_default();
        if found != content {
            problems.push(format!("{name} holds {found:?}, want {content:?}"));
        }
    }
    if dist.join("stale.js").exists() {
        problems.push("stale.js is still there".to_owned());
    }
    let modified = fs::metadata(dist.join("same.js")).and_then(|found| found.modified());
    if modified.is_ok_and(|modified| modified != hour_ago) {
        problems.push("same.js, unchanged, was written again".to_owned());
    }
    problems
}

/// web-build leaves the dist of its own `WEB_DIR` holding exactly the new SPA, and the unchanged
/// file's modification time alone, so cargo rebuilds the binary only for a changed SPA.
#[test]
fn web_build_syncs_only_what_changed_into_its_own_dist() {
    assert_eq!(sync_problems(None, &[]), Vec::<String>::new());
}

/// The controls: a sync with its operands reversed, without --delete, without --checksum, and no
/// sync at all are each found.
#[test]
fn the_sync_controls_fail() {
    let rsync = real_rsync();
    let without = |flag: &str| {
        format!(
            "#!/bin/sh\nfor a in \"$@\"; do shift; [ \"$a\" = {flag} ] || set -- \"$@\" \"$a\"; done\n\
             exec '{rsync}' \"$@\"\n"
        )
    };
    let reversed = format!("#!/bin/sh\nexec '{rsync}' \"$1\" \"$2\" \"$3\" \"$5\" \"$4\"\n");
    for (name, script, extra, wanted) in [
        (
            "reversed",
            Some(reversed),
            &[][..],
            "index.html holds \"old\"",
        ),
        (
            "no --delete",
            Some(without("--delete")),
            &[][..],
            "stale.js",
        ),
        (
            "no --checksum",
            Some(without("--checksum")),
            &[][..],
            "same.js",
        ),
        ("no sync", None, &["WEB_DIST_SYNC_DIR="][..], "same.js"),
    ] {
        let problems = sync_problems(script.as_deref(), extra);
        assert!(
            problems.iter().any(|problem| problem.starts_with(wanted)),
            "{name}: {problems:?}"
        );
    }
}

/// Control: a sync directory fixed on the checkout, as a `WEB_DIR` override would meet it, is refused
/// before anything runs.
#[test]
#[should_panic(expected = "names this checkout's dist")]
fn a_sync_into_the_checkout_is_refused() {
    let fixed = format!(
        "WEB_DIST_SYNC_DIR={}",
        meta::repo().path("web/dist").display()
    );
    sync_problems(None, &[&fixed]);
}
