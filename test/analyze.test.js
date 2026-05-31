import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { analyzeMarkdown } from "../src/analyze.js";

describe("analyzeMarkdown", () => {
  it("marks a publish-ready article as ok", () => {
    const result = analyzeMarkdown(`---
title: Launch notes
description: A short project update.
---

# Launch notes

This release prepares the project for early open-source collaboration.
`);

    assert.equal(result.ok, true);
    assert.deepEqual(result.issues, []);
    assert.equal(result.metadata.title, "Launch notes");
  });

  it("reports missing frontmatter", () => {
    const result = analyzeMarkdown("# Title\n\nBody text.");

    assert.equal(result.ok, false);
    assert.match(result.issues.join("\n"), /frontmatter/);
  });

  it("reports a missing title field", () => {
    const result = analyzeMarkdown(`---
description: No title yet.
---

Body text.
`);

    assert.equal(result.ok, false);
    assert.match(result.issues.join("\n"), /title/);
  });

  it("reports an empty body", () => {
    const result = analyzeMarkdown(`---
title: Empty
---
`);

    assert.equal(result.ok, false);
    assert.match(result.issues.join("\n"), /body/);
  });

  it("reports empty input", () => {
    const result = analyzeMarkdown("");

    assert.equal(result.ok, false);
    assert.match(result.issues.join("\n"), /empty/);
  });

  it("uses configured required fields", () => {
    const result = analyzeMarkdown(`---
title: Launch notes
---

Body text.
`, {
      requiredFields: ["title", "description"]
    });

    assert.equal(result.ok, false);
    assert.match(result.issues.join("\n"), /description/);
  });

  it("checks configured title and description lengths", () => {
    const result = analyzeMarkdown(`---
title: This title is too long
description: This description is also too long
---

Body text.
`, {
      maxTitleLength: 10,
      maxDescriptionLength: 20
    });

    assert.equal(result.ok, false);
    assert.match(result.issues.join("\n"), /title length/);
    assert.match(result.issues.join("\n"), /description length/);
  });
});
