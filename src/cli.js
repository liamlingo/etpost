#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { readdir } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { analyzeMarkdown } from "./analyze.js";

const [, , command, ...args] = process.argv;
const jsonOutput = args.includes("--json");
const paths = args.filter((arg) => arg !== "--json");

if (command !== "check" || paths.length === 0) {
  printUsage();
  process.exitCode = 1;
} else {
  try {
    const config = await loadConfig(process.cwd());
    const filePaths = await expandPaths(paths);
    const results = [];

    for (const filePath of filePaths) {
      const markdown = await readFile(filePath, "utf8");
      const result = analyzeMarkdown(markdown, config);
      results.push({
        file: filePath,
        ok: result.ok,
        issues: result.issues,
        metadata: result.metadata
      });
    }

    const ok = results.every((result) => result.ok);

    if (jsonOutput) {
      console.log(JSON.stringify({ ok, files: results }, null, 2));
    } else {
      printTextResults(results);
    }

    if (!ok) {
      process.exitCode = 1;
    }
  } catch (error) {
    if (jsonOutput) {
      console.log(JSON.stringify({
        ok: false,
        error: error.message
      }, null, 2));
    } else {
      console.error(error.message);
    }
    process.exitCode = 1;
  }
}

function printUsage() {
  console.log("Usage: etpost check [--json] <article.md...>");
}

function printTextResults(results) {
  for (const result of results) {
    if (result.ok) {
      console.log(`Ready to publish: ${basename(result.file)}`);
      continue;
    }

    console.log(`Not ready: ${basename(result.file)}`);
    for (const issue of result.issues) {
      console.log(`- ${issue}`);
    }
  }
}

async function loadConfig(cwd) {
  try {
    const raw = await readFile(join(cwd, ".etpostrc.json"), "utf8");
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === "ENOENT") {
      return {};
    }
    throw new Error(`Unable to load .etpostrc.json: ${error.message}`);
  }
}

async function expandPaths(paths) {
  const expanded = [];

  for (const path of paths) {
    if (!path.includes("*")) {
      expanded.push(path);
      continue;
    }

    const directory = dirname(path);
    const pattern = basename(path);
    const matcher = globPatternToRegExp(pattern);
    const entries = await readdir(directory === "." ? process.cwd() : directory);
    const matches = entries
      .filter((entry) => matcher.test(entry))
      .sort()
      .map((entry) => join(directory, entry));

    if (matches.length === 0) {
      throw new Error(`No input files matched: ${path}`);
    }

    expanded.push(...matches);
  }

  if (expanded.length === 0) {
    throw new Error("No input files matched.");
  }

  return expanded;
}

function globPatternToRegExp(pattern) {
  const escaped = pattern
    .split("*")
    .map((part) => part.replace(/[|\\{}()[\]^$+?.]/g, "\\$&"))
    .join(".*");

  return new RegExp(`^${escaped}$`);
}
