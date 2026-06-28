# @vmvarela/semantic-release-rpm

[![CI](https://github.com/vmvarela/semantic-release-rpm/actions/workflows/ci.yml/badge.svg)](https://github.com/vmvarela/semantic-release-rpm/actions/workflows/ci.yml)

[semantic-release](https://github.com/semantic-release/semantic-release) plugin to dispatch RPM build events via GitHub repository dispatch.

| Step      | Description |
|-----------|-------------|
| `verifyConditions` | Verify `GH_TOKEN` (or `GITHUB_TOKEN`) and `RPM_DISPATCH_REPO` env vars are set |
| `publish`          | Dispatch an `rpm-publish` event to the configured repository |

## Usage

Add to your `.releaserc.yml`:

```yaml
plugins:
  - - "@vmvarela/semantic-release-rpm"
  - - "@semantic-release/github"
```

## Environment variables

| Variable            | Description |
|---------------------|-------------|
| `GH_TOKEN`          | GitHub token with repo scope (or `GITHUB_TOKEN`) |
| `RPM_DISPATCH_REPO` | Repository to dispatch the RPM build event to (e.g. `vmvarela/rpm-repo`) |
