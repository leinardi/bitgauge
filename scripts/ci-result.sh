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
# The decision of ci.yaml's ci-result job, the one check the branch ruleset requires and the
# release gates on: reads the needs context as JSON in NEEDS and the event name in EVENT, and fails
# unless every needed job succeeded or was skipped for a reason the run allows:
#
# - conventional-commits, on a push or a dispatch (it runs on pull requests only);
# - rust, web, credentials, image and e2e, when the changes job found no code changed (code=false);
# - audit, when the changes job found no dependency changed (deps=false).
#
# The changes job itself must succeed with both outputs. A trusted run's skipped image job is a
# failure; a fork pull request that changes code, which gets no dhi.io credentials, fails with the
# reason and the merge path (docs/internal/release.md, Required Checks and Fork Pull Requests).

set -euo pipefail

: "${NEEDS:?NEEDS must hold the needs context as JSON}"
: "${EVENT:?EVENT must hold the event name}"

changes="$(jq -r '.changes.result // "missing"' <<<"${NEEDS}")"
code="$(jq -r '.changes.outputs.code // ""' <<<"${NEEDS}")"
deps="$(jq -r '.changes.outputs.deps // ""' <<<"${NEEDS}")"
if [[ "${changes}" != success ]] || [[ "${code}" != true && "${code}" != false ]] ||
  [[ "${deps}" != true && "${deps}" != false ]]; then
  echo "::error title=No change classification::The changes job did not succeed with code and deps (result ${changes}, code '${code}', deps '${deps}'), so no skip can be allowed."
  exit 1
fi

if [[ "${code}" == true && "$(jq -r '.credentials.outputs.pull // ""' <<<"${NEEDS}")" == false ]]; then
  echo "::error title=Fork pull request::The image job was skipped because a pull request from a fork gets no dhi.io credentials. Merge it through a replacement pull request (docs/internal/release.md, Required Checks and Fork Pull Requests)."
  exit 1
fi

failed="$(jq -r --arg event "${EVENT}" --arg code "${code}" --arg deps "${deps}" '
  to_entries[]
  | select(.value.result != "success")
  | select(
      (
        .value.result == "skipped"
        and (
          ($event != "pull_request" and .key == "conventional-commits")
          or ($code == "false" and (.key | IN("rust", "web", "credentials", "image", "e2e")))
          or ($deps == "false" and .key == "audit")
        )
      ) | not
    )
  | "\(.key): \(.value.result)"
' <<<"${NEEDS}")"
if [[ -n "${failed}" ]]; then
  echo "::error::Needed jobs did not succeed:"
  echo "${failed}"
  exit 1
fi
echo "Every needed job succeeded or was skipped for an allowed reason (code=${code}, deps=${deps})."
