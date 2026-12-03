# Releasing

The short version. How it works, the one-time setup and what to do when something fails are in
[docs/internal/release.md](docs/internal/release.md).

Needs the GitHub CLI (`gh`) with write access to the repository. Run it on `main`, once CI has
passed on the commit's push to `main`, and once the accuracy harness runs for this commit are
recorded in [docs/internal/qa/harness-runs/](docs/internal/qa/harness-runs/README.md).

## A release

```sh
gh workflow run release.yaml -f dry_run=true   # rehearse: the version, the mode, every check
gh workflow run release.yaml                   # release the version the commits produce
gh workflow run release.yaml -f version=X.Y.Z  # or force a version
```

Left empty, the version is derived by `svu` from the Conventional Commits since the last tag. The
workflow builds, scans and verifies everything, and only then pushes the tag and publishes; nobody
pushes a tag by hand.

## When something fails

Failed before the tag was pushed: nothing is published; fix the cause on `main` and dispatch again.
Failed after it: use "Re-run all jobs" on the failed run, which keeps its commit and inputs
([Recovering a Failed Release](docs/internal/release.md#recovering-a-failed-release)).
