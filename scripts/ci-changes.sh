#!/usr/bin/env bash
#
# This file is part of BitGauge.
#
# Copyright (c) 2026 Roberto Leinardi
#
# BitGauge is free software: you can redistribute it and/or modify
# it under the terms of the GNU General Public License as published by
# the Free Software Foundation, either version 3 of the License, or
# (at your option) any later version.
#
# BitGauge is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
# GNU General Public License for more details.
#
# You should have received a copy of the GNU General Public License
# along with BitGauge.  If not, see <http://www.gnu.org/licenses/>.
#
#
# Classifies the paths a pull request changes, for the changes job of ci.yaml (AGENTS.md, No gate
# passes on nothing): reads one path per line on stdin and prints code=true|false and
# deps=true|false, in the GITHUB_OUTPUT format.
#
# code=false only when every path is documentation that no skipped job reads: docs/ except the
# design snapshot, the Markdown at the root and under .github, .agents/ and LICENSE. The documents
# a Rust or web test reads are code (meta/tests/ci_gates.rs finds them). Any other path, or no
# path at all, is code=true: a path this script does not know runs everything.
#
# deps=true when a file the dependency audit reads, or the audit itself (its make targets and this
# workflow), changed; also with no path at all.

set -euo pipefail

code=false
deps=false
seen=false
while IFS= read -r path || [[ -n "${path}" ]]; do
  [[ -n "${path}" ]] || continue
  seen=true
  case "${path}" in
    Cargo.toml | Cargo.lock | */Cargo.toml | deny*.toml | web/package.json | web/package-lock.json | \
      .mk/audit-deps.mk | .mk/rust.mk | .github/workflows/ci.yaml)
      deps=true
      ;;
  esac
  case "${path}" in
    # Read by tests in the rust and web jobs.
    README.md | docs/features/configuration.md | docs/features/security.md) code=true ;;
    docs/design_system/*) code=true ;;
    docs/* | .agents/* | LICENSE | .github/*.md) ;;
    */*) code=true ;;
    *.md) ;;
    *) code=true ;;
  esac
done

if [[ "${seen}" == false ]]; then
  code=true
  deps=true
fi
printf 'code=%s\ndeps=%s\n' "${code}" "${deps}"
