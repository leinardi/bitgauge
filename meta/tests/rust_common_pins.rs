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

//! The pins of the rust-common crates in the root `Cargo.toml`: every `[workspace.dependencies]`
//! line on the repository names a `vX.Y.Z` tag with `version` equal to its `<major>.<minor>`, and
//! all lines name one tag, so a bump that misses a line, or moves the tag without the version,
//! fails here and not in a build. The check is rust-common's `repo_meta::git_pins`, which holds its
//! negative controls.

use repo_meta::git_pins::{RUST_COMMON_URL, root_git_pins};
use repo_meta::report;

#[test]
fn the_rust_common_pins_agree() {
    let problems = root_git_pins(&meta::repo(), RUST_COMMON_URL);
    assert!(problems.is_empty(), "{}", report(&problems));
}
