# Roadmap

`etpost` is being built in small, testable increments.

## Phase 1: Publishing Readiness

- Markdown frontmatter checks. Done in `0.1.0`.
- Required metadata validation. Done in `0.1.0`.
- Configurable metadata validation. In progress for `0.2.0`.
- Local CLI output for publishing readiness. Done in `0.1.0`.
- CI-ready JSON output. In progress for `0.2.0`.
- Multi-file checks for article collections. In progress for `0.2.0`.

## Phase 2: Workflow Automation

- Configurable required fields.
- Article collections and batch checks.
- Changelog and release-note helpers.
- Pull request summary support.

## Phase 3: Platform Adapters

- Adapter interface for publishing targets.
- Dry-run support before publishing.
- Safer credential handling patterns.
- Integration tests for adapter behavior.

## Phase 4: Maintainer Automation

- Issue and PR triage helpers.
- Release workflow checks.
- Security-focused automation for dependencies and secrets.
