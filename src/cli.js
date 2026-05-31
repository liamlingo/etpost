#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { analyzeMarkdown } from "./analyze.js";

const [, , command, filePath] = process.argv;

if (command !== "check" || !filePath) {
  printUsage();
  process.exitCode = 1;
} else {
  try {
    const markdown = await readFile(filePath, "utf8");
    const result = analyzeMarkdown(markdown);

    if (result.ok) {
      console.log(`Ready to publish: ${basename(filePath)}`);
    } else {
      console.log(`Not ready: ${basename(filePath)}`);
      for (const issue of result.issues) {
        console.log(`- ${issue}`);
      }
      process.exitCode = 1;
    }
  } catch (error) {
    console.error(`Unable to read ${filePath}: ${error.message}`);
    process.exitCode = 1;
  }
}

function printUsage() {
  console.log("Usage: etpost check <article.md>");
}
