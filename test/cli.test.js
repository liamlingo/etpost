import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { spawnSync } from "node:child_process";

const cliPath = new URL("../src/cli.js", import.meta.url).pathname;

describe("CLI", () => {
  it("checks multiple files and exits non-zero when one is not ready", async () => {
    const dir = await mkdtemp(join(tmpdir(), "etpost-cli-"));
    try {
      const ready = join(dir, "ready.md");
      const draft = join(dir, "draft.md");
      await writeFile(ready, readyArticle("Ready article"));
      await writeFile(draft, "# Draft\n\nBody text.");

      const result = spawnSync(process.execPath, [cliPath, "check", ready, draft], {
        encoding: "utf8"
      });

      assert.equal(result.status, 1);
      assert.match(result.stdout, /Ready to publish: ready\.md/);
      assert.match(result.stdout, /Not ready: draft\.md/);
      assert.match(result.stdout, /frontmatter/);
    } finally {
      await rm(dir, { force: true, recursive: true });
    }
  });

  it("loads .etpostrc.json from the working directory", async () => {
    const dir = await mkdtemp(join(tmpdir(), "etpost-config-"));
    try {
      const article = join(dir, "article.md");
      await writeFile(join(dir, ".etpostrc.json"), JSON.stringify({
        requiredFields: ["title", "description"]
      }));
      await writeFile(article, `---
title: Missing description
---

Body text.
`);

      const result = spawnSync(process.execPath, [cliPath, "check", article], {
        cwd: dir,
        encoding: "utf8"
      });

      assert.equal(result.status, 1);
      assert.match(result.stdout, /description/);
    } finally {
      await rm(dir, { force: true, recursive: true });
    }
  });

  it("prints machine-readable JSON output", async () => {
    const dir = await mkdtemp(join(tmpdir(), "etpost-json-"));
    try {
      const article = join(dir, "article.md");
      await writeFile(article, readyArticle("JSON article"));

      const result = spawnSync(process.execPath, [cliPath, "check", article, "--json"], {
        encoding: "utf8"
      });

      assert.equal(result.status, 0);
      const output = JSON.parse(result.stdout);
      assert.equal(output.ok, true);
      assert.equal(output.files.length, 1);
      assert.equal(output.files[0].metadata.title, "JSON article");
    } finally {
      await rm(dir, { force: true, recursive: true });
    }
  });

  it("expands simple glob patterns", async () => {
    const dir = await mkdtemp(join(tmpdir(), "etpost-glob-"));
    try {
      await writeFile(join(dir, "one.md"), readyArticle("One"));
      await writeFile(join(dir, "two.md"), readyArticle("Two"));

      const result = spawnSync(process.execPath, [cliPath, "check", join(dir, "*.md")], {
        encoding: "utf8"
      });

      assert.equal(result.status, 0);
      assert.match(result.stdout, /Ready to publish: one\.md/);
      assert.match(result.stdout, /Ready to publish: two\.md/);
    } finally {
      await rm(dir, { force: true, recursive: true });
    }
  });

  it("fails when any glob pattern matches no files", async () => {
    const dir = await mkdtemp(join(tmpdir(), "etpost-empty-glob-"));
    try {
      const ready = join(dir, "ready.md");
      await writeFile(ready, readyArticle("Ready"));

      const result = spawnSync(
        process.execPath,
        [cliPath, "check", ready, join(dir, "*.missing.md")],
        { encoding: "utf8" }
      );

      assert.equal(result.status, 1);
      assert.match(result.stderr, /No input files matched/);
    } finally {
      await rm(dir, { force: true, recursive: true });
    }
  });
});

function readyArticle(title) {
  return `---
title: ${title}
description: Test description.
---

# ${title}

Body text.
`;
}
