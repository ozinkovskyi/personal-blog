#!/usr/bin/env node
import { writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const slug = process.argv[2];
if (!slug) {
  console.error("usage: npm run new-post -- <slug>");
  process.exit(1);
}

const dir = "src/content/posts";
if (!existsSync(dir)) await mkdir(dir, { recursive: true });

const path = join(dir, `${slug}.mdx`);
if (existsSync(path)) {
  console.error(`already exists: ${path}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const content = `---
title: ""
description: ""
pubDate: ${today}
tags: []
draft: true
---

`;

await writeFile(path, content);
console.log(`created ${path}`);
