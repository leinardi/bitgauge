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
# passes on nothing): reads NUL-separated paths on stdin, as git diff -z --name-only prints them
# (raw, never quoted, whatever characters they hold), and prints code=true|false and
# deps=true|false, in the GITHUB_OUTPUT format.
#
# code=false only when every path is documentation that no skipped job reads: docs/ except the
# design snapshot, the Markdown at the root and under .github, .agents/ and LICENSE. The documents
# a Rust or web test reads are code (meta/tests/ci_gates.rs finds them). Any other path, or no
# path at all, is code=true: a path this script does not know runs everything.
#
# deps=true when a file the dependency audit reads or runs changed: the manifests and lockfiles, the
# cargo-deny configs, the toolchain, the make files that make audit-deps loads (the Makefile, .mk/
# and the mk-common bootstrap) and this workflow. Also for a path this script does not know, or no
# path at all: deps=false only when every path is one the audit is known not to read.

set -euo pipefail

code=false
deps=false
seen=false
while IFS= read -r -d '' path || [[ -n "${path}" ]]; do
  [[ -n "${path}" ]] || continue
  seen=true
  case "${path}" in
    Cargo.toml | Cargo.lock | */Cargo.toml | deny*.toml | rust-toolchain.toml | Makefile | .mk/* | \
      scripts/bootstrap-mk-common.sh | web/package.json | web/package-lock.json | web/.npmrc | \
      .github/workflows/ci.yaml)
      deps=true
      ;;
    # Known paths the audit does not read.
    src/* | tests/* | build.rs | api/* | testenv/* | meta/* | test/* | tools/* | scripts/* | \
      deployments/* | overrides/* | web/src/* | web/e2e/* | web/parity/* | web/screenshots/* | \
      web/harness/* | web/design/* | docs/* | .agents/* | .github/* | LICENSE | *.md) ;;
    *) deps=true ;;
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
