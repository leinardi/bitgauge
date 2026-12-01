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

//! `scripts/check-license-headers.sh` reads every governed file in one awk process, so a header must
//! count for its own file only. The real tree, where every file has one, cannot show that: the script
//! runs here in scratch repositories that each hold one file it must reject, and name, between two
//! good ones, or the good counterpart.

use std::path::Path;

use repo_meta::scratch::ScratchRepo;

const SCRIPT: &str = "scripts/check-license-headers.sh";

/// A Rust file with its header, which the script accepts.
const GOOD: &str = "/*
 * This file is part of BitGauge.
 *
 * Copyright (c) 2026 Roberto Leinardi
 *
 * BitGauge is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 */
";

const PROVENANCE: &str = concat!(
    "// Adapted from swarm-scheduler-exporter/meta/src/repo.rs at 722b8a3, MIT, ",
    "Copyright (c) 2026 Roberto Leinardi\n"
);

/// The Makefile the script reads `MK_COMMON_FILES` from; untracked here, so not itself checked.
const MAKEFILE: &str = "MK_COMMON_FILES := help.mk\n";

/// Runs the script where only `files` are tracked: whether it passed, and its output.
fn check(files: &[(&str, &str)]) -> (bool, String) {
    let scratch = ScratchRepo::new();
    scratch.write("Makefile", MAKEFILE);
    for (name, content) in files {
        scratch.write(name, content);
        scratch.git(&["add", "--", name]);
    }
    scratch.run(Path::new(&meta::repo().path(SCRIPT)), &[])
}

#[test]
fn each_file_is_judged_on_its_own_header() {
    let without_grant = GOOD.replace("(at your option) any later version", "");
    let with_provenance = format!("{GOOD}{PROVENANCE}");
    let without_commit = format!("{GOOD}{}", PROVENANCE.replace(" at 722b8a3", ""));
    // GOOD's last required line is its ninth, and the window holds 25.
    let at_the_window = format!("{}{GOOD}", "// filler\n".repeat(16));
    let past_the_window = format!("{}{GOOD}", "// filler\n".repeat(17));
    for (why, name, content, pass) in [
        ("no header", "b.rs", "//! A module.\n", false),
        ("an empty file", "b.rs", "", false),
        ("no grant", "b.rs", without_grant.as_str(), false),
        ("the window's last line", "b.rs", &at_the_window, true),
        ("past the window", "b.rs", &past_the_window, false),
        ("a provenance line", "b.rs", &with_provenance, true),
        ("provenance without commit", "b.rs", &without_commit, false),
        // awk reads an operand of this form as an assignment.
        ("an = in the name", "b=c.rs", GOOD, true),
        ("an = in the name, no header", "b=c.rs", "//! x\n", false),
        ("a space in the name", "b c.rs", GOOD, true),
        ("a space in the name, no header", "b c.rs", "//! x\n", false),
    ] {
        // One good file sorts before the case's, one after it.
        let (passed, output) = check(&[("a.rs", GOOD), (name, content), ("z.rs", GOOD)]);
        assert_eq!(passed, pass, "{why}:\n{output}");
        let listed: Vec<&str> = output
            .lines()
            .filter_map(|line| line.strip_prefix("  "))
            .collect();
        let want = if pass { Vec::new() } else { vec![name] };
        assert_eq!(listed, want, "{why}: the files named\n{output}");
    }
}

/// With no governed file tracked the script would check nothing.
#[test]
fn no_governed_file_is_refused() {
    let (passed, output) = check(&[("README.md", "# x\n")]);
    assert!(
        !passed && output.contains("No governed source file"),
        "want a refusal:\n{output}"
    );
}
