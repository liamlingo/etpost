const frontmatterPattern = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export function analyzeMarkdown(markdown) {
  const issues = [];
  const input = String(markdown ?? "");

  if (input.trim().length === 0) {
    return {
      ok: false,
      issues: ["Content is empty."],
      metadata: {}
    };
  }

  const frontmatterMatch = input.match(frontmatterPattern);
  if (!frontmatterMatch) {
    issues.push("Missing YAML frontmatter block.");
  }

  const metadata = frontmatterMatch ? parseFrontmatter(frontmatterMatch[1]) : {};
  if (!metadata.title) {
    issues.push("Missing required frontmatter field: title.");
  }

  const body = frontmatterMatch ? input.slice(frontmatterMatch[0].length) : input;
  if (body.trim().length === 0) {
    issues.push("Article body is empty.");
  }

  return {
    ok: issues.length === 0,
    issues,
    metadata
  };
}

function parseFrontmatter(source) {
  const metadata = {};

  for (const line of source.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) {
      continue;
    }

    const [, key, rawValue] = match;
    metadata[key] = rawValue.replace(/^["']|["']$/g, "").trim();
  }

  return metadata;
}
