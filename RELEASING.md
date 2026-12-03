# Releasing

The short version. How it works, the one-time setup and what to do when something fails are in
[docs/internal/release.md](docs/internal/release.md).

Needs the GitHub CLI (`gh`) with write access to the repository. Run it on `main` once CI has
passed on the commit's push to `main`, and once the accuracy harness has passed for this commit:
its CI tier (`harness.yaml`, dispatched by hand), its manual floor and ceiling tiers and the real
Safari and iOS checks, recorded in
[docs/internal/qa/harness-runs/](docs/internal/qa/harness-runs/README.md). The release workflow
does not check the harness: these steps are the gate.

## A release

Rehearse first: the dry run resolves the version and the mode and runs every check, and publishes
nothing.

```sh
gh workflow run release.yaml -f dry_run=true
```

Once it has passed, release the version the commits produce:

```sh
gh workflow run release.yaml
```

To force a version instead, pass it as `-f version=` with a real `X.Y.Z`, in a dispatch of its own.
Left empty, the version is derived by `svu` from the Conventional Commits since the last tag. The
workflow builds, scans and verifies everything, and only then pushes the tag and publishes; nobody
pushes a tag by hand.

## When something fails

Failed before the tag was pushed: nothing is published; fix the cause on `main` and dispatch again.
Failed after it: use "Re-run all jobs" on the failed run, which keeps its commit and inputs
([Recovering a Failed Release](docs/internal/release.md#recovering-a-failed-release)).
