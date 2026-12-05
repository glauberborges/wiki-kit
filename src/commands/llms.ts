// `llms` — thin wiring only; writeArtifacts already does the generation,
// artifact filtering, and summary printing.

import { join } from "node:path";
import { loadConfig, resolveDocsDir } from "../core/config.js";
import { runCli } from "../core/entrypoint.js";
import { writeArtifacts } from "../core/llms.js";
import { findRepoRoot, loadPages } from "../core/pages.js";

export function run(args: string[]): void {
  const repoRoot = findRepoRoot(process.cwd());
  const wikiDir = join(repoRoot, "wiki");
  const config = loadConfig(wikiDir);
  const pages = loadPages(wikiDir, resolveDocsDir(repoRoot, config));

  writeArtifacts(pages, wikiDir, repoRoot, config);
}

runCli(import.meta.url, () => run(process.argv.slice(2)));
