# OSS Readiness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a credible early-stage open-source foundation for `etpost` with a minimal tested CLI.

**Architecture:** Keep behavior split between a pure analyzer module and a CLI wrapper. Documentation describes the project honestly as early-stage and frames future automation work.

**Tech Stack:** Node.js 20+, built-in `node:test`, GitHub Actions.

---

### Task 1: Project Metadata and Tests

**Files:**
- Create: `package.json`
- Create: `test/analyze.test.js`

- [x] **Step 1: Define package metadata and scripts**

Create `package.json` with `test` and `check` scripts and a `bin` entry for `etpost`.

- [x] **Step 2: Write analyzer tests before implementation**

Cover valid content, missing file, missing frontmatter, missing title, and empty body.

### Task 2: Analyzer and CLI

**Files:**
- Create: `src/analyze.js`
- Create: `src/cli.js`

- [x] **Step 1: Implement the analyzer**

Return `{ ok, issues, metadata }` from Markdown input.

- [x] **Step 2: Implement the CLI**

Support `etpost check <file>` and print a concise readiness report.

### Task 3: Open Source Readiness

**Files:**
- Create: `README.md`
- Create: `LICENSE`
- Create: `CONTRIBUTING.md`
- Create: `CODE_OF_CONDUCT.md`
- Create: `SECURITY.md`
- Create: `CHANGELOG.md`
- Create: `ROADMAP.md`
- Create: `.github/workflows/ci.yml`
- Create: `.github/pull_request_template.md`
- Create: `.github/ISSUE_TEMPLATE/bug_report.yml`
- Create: `.github/ISSUE_TEMPLATE/feature_request.yml`

- [x] **Step 1: Add clear public documentation**

Explain what the project does, how to run it, and how to contribute.

- [x] **Step 2: Add maintenance and security process files**

Make reporting and contribution paths explicit.

- [x] **Step 3: Add CI**

Run `npm test` on pushes and pull requests.
