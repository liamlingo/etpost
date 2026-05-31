# OSS Readiness Design

## Goal

Prepare `etpost` as a credible early-stage open-source project for article and content publishing workflow automation.

## Scope

This change creates a public-facing project foundation and a minimal CLI prototype. The repository should be honest about being early-stage while showing clear maintenance intent, security awareness, contribution paths, and automated quality checks.

## Project Positioning

`etpost` helps maintainers, writers, and small teams check content before publishing. The first capability is a Markdown readiness check that validates frontmatter, title, body content, and basic publishing metadata.

## Architecture

The CLI entrypoint parses command-line arguments and delegates content analysis to a small reusable module. The analyzer returns structured issues and a status so future publishing adapters can reuse the same checks without depending on terminal output.

## Files

- `src/analyze.js`: Reads and analyzes Markdown content.
- `src/cli.js`: Command-line interface for `etpost check`.
- `test/analyze.test.js`: Node test runner coverage for analyzer behavior.
- Project docs: README, roadmap, contributing, security, changelog, and governance files.
- GitHub metadata: issue templates, pull request template, and CI workflow.

## Testing

Use Node's built-in test runner. CI runs tests on pull requests and pushes to `main`.

## Non-Goals

This version does not implement real publishing to third-party platforms, credential storage, or background automation. Those features belong on the roadmap and should be added after security design and tests.
