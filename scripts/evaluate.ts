// scripts/evaluate.ts — SPF cohort runtime. Reads intake + GOAL, picks a cohort,
// scores N variants in parallel, writes JSON + markdown. Helpers: selectCohort,
// evaluateVariant, aggregate. Script-as-orchestrator; no Runner class.
import { readFileSync, readdirSync, writeFileSync, mkdirSync, statSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import { evaluatorsFor } from "../templates/_evaluators";
import { defaultChecksForShape } from "../templates/_eval_checks";
import type {
  AudienceType, CheckJudgment, CheckStatus, CheckTemplate,
  Evaluator, EvaluatorJudgment, RunReport, StateShape, VariantScore,
} from "../templates/_types";

type Args = {
  variantsDir: string; goal: string; intake: string; shape: StateShape;
  slugs?: string[]; cohortSize: number; output: string;
  model: string; concurrency: number; dryRun: boolean; verbose: boolean;
};
const SHAPES: StateShape[] = ["sequential","dashboard","stream","conversation","browse","compare","editor"];
const AUDIENCES: AudienceType[] = ["operator","buyer","partner","internal","other"];
const die = (msg: string): never => { process.stderr.write(`error: ${msg}\n`); process.exit(2); };
const log = (args: Args, msg: string) => { if (args.verbose) process.stderr.write(`${msg}\n`); };
const kebab = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function parseArgs(argv: string[]): Args {
  const get = (k: string) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
  const need = (k: string): string => { const v = get(k); if (!v) die(`missing required flag: ${k}`); return v as string; };
  const shape = need("--shape") as StateShape;
  if (!SHAPES.includes(shape)) die(`--shape must be one of ${SHAPES.join("|")}`);
  const variantsDir = resolve(need("--variants-dir"));
  const ts = new Date().toISOString().replace(/[:.]/g, "-");
  return {
    variantsDir, goal: resolve(need("--goal")), intake: resolve(need("--intake")), shape,
    slugs: get("--slugs")?.split(",").map(s => s.trim()).filter(Boolean),
    cohortSize: Number(get("--cohort-size") ?? 5),
    output: resolve(get("--output") ?? join(dirname(variantsDir), ".cohort", "runs", `${ts}.json`)),
    model: get("--model") ?? "claude-opus-4-7", concurrency: Number(get("--concurrency") ?? 8),
    dryRun: argv.includes("--dry-run"), verbose: argv.includes("--verbose"),
  };
}

function parseGoal(path: string, shape: StateShape): { pressRelease: string; checks: CheckTemplate[] } {
  const txt = readFileSync(path, "utf8");
  const pr = (txt.match(/##\s*The press release[\s\S]*?\n>\s*\*?"([\s\S]*?)"\*?\s*\n/)?.[1] ?? "").replace(/\s+/g, " ").trim();
  if (!pr) die(`could not parse press release from ${path}`);
  const fitAll = txt.split(/##\s*Fitness function/i)[1] ?? "";
  const stop = fitAll.search(/\n#{2,3}\s+/); const fit = stop > 0 ? fitAll.slice(0, stop) : fitAll;
  const re = /-\s*\[\s*[ x]?\s*\]\s*\*\*([^*]+?)\.?\*\*\s*([^\n]+)/g;
  const caseChecks: CheckTemplate[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(fit))) { const d = m[2]!.trim(); caseChecks.push({ id: kebab(m[1]!.trim()), shape: "any", question: d, passCriterion: d }); }
  // Case-specific overrides: when GOAL.md has its own checks, those are authoritative.
  // Shape defaults seed only when GOAL.md hasn't written any.
  return { pressRelease: pr, checks: caseChecks.length > 0 ? caseChecks : defaultChecksForShape(shape) };
}

function parseIntake(path: string): { audience: AudienceType; lead: Evaluator; caseSlug: string } {
  const txt = readFileSync(path, "utf8");
  const aud = txt.split(/##\s*2\.\s*Audience type/i)[1]?.match(/`?(operator|buyer|partner|internal|other)`?/i)?.[1]?.toLowerCase() as AudienceType;
  if (!aud || !AUDIENCES.includes(aud)) die(`intake field 2 audience must be one of ${AUDIENCES.join("|")}`);
  const userSec = txt.split(/##\s*3\.\s*The named user/i)[1]?.split(/\n##\s/)[0] ?? "";
  const grab = (k: string) => userSec.match(new RegExp(`\\*?\\*?${k}:?\\*?\\*?\\s*([^\\n]+)`, "i"))?.[1]?.replace(/\*+/g, "").trim() ?? "";
  const name = grab("Name") || "Lead Evaluator";
  const says = (txt.split(/##\s*4\.\s*Pain in user voice/i)[1]?.split(/\n##\s/)[0] ?? "").match(/>\s*"?([^"\n]+?)"?\s*$/m)?.[1]?.trim() ?? "";
  return { audience: aud, caseSlug: path.replace(/^.*\//, "").replace(/\.md$/, ""),
    lead: { id: `lead-${kebab(name)}`, name, role: grab("Role") || "named user", scope: grab("Scope"),
      audience: aud, archetype: "lead-named-user", techFluency: "medium",
      saysWhenEvaluating: says, lens: ["press release fit", "value-axis honored"], shapeAffinity: {} } };
}

function selectCohort(audience: AudienceType, count: number, caseSlug: string): Evaluator[] {
  const pool = evaluatorsFor(audience);
  if (pool.length === 0 || count <= 0) return [];
  let seed = (() => { let h = 2166136261; for (let i = 0; i < caseSlug.length; i++) { h ^= caseSlug.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; })();
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 0x100000000; };
  const pick = (from: Evaluator[], n: number): Evaluator[] => {
    const arr = [...from], out: Evaluator[] = [];
    while (arr.length && out.length < n) out.push(arr.splice(Math.floor(rand() * arr.length), 1)[0]!);
    return out;
  };
  const battle = pool.filter(e => e.battleTested);
  const chosen: Evaluator[] = [...pick(battle, count)];
  const seen = new Set(chosen.map(e => e.id));
  if (chosen.length < count) for (const e of pick(pool.filter(p => !seen.has(p.id)), count - chosen.length)) { chosen.push(e); seen.add(e.id); }
  if (!chosen.some(e => /skeptic|hostile/i.test(e.archetype ?? ""))) {
    const sk = pool.find(e => !seen.has(e.id) && /skeptic|hostile/i.test(e.archetype ?? ""));
    if (sk) { if (chosen.length >= count) chosen.pop(); chosen.push(sk); }
  }
  return chosen;
}

function extractJson(text: string): unknown {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = (fenced?.[1] ?? text).trim();
  const a = raw.indexOf("{"), b = raw.lastIndexOf("}");
  if (a < 0 || b < 0) throw new Error("no JSON object in response");
  return JSON.parse(raw.slice(a, b + 1));
}

async function evaluateVariant(
  client: Anthropic, args: Args, ev: Evaluator, slug: string, source: string,
  pressRelease: string, checks: CheckTemplate[], scaffold: string,
): Promise<EvaluatorJudgment> {
  const persona = `You are ${ev.name}, ${ev.role}, ${ev.scope}.\nLens: ${ev.lens.join(", ")}.\nUnder-breath: "${ev.saysWhenEvaluating}".\nTech fluency: ${ev.techFluency}. Archetype: ${ev.archetype ?? "n/a"}.`;
  const slots: Record<string, string> = {
    "persona.name": ev.name, "persona.role": ev.role, "persona.scope": ev.scope,
    "persona.lens": ev.lens.join(", "), "persona.saysWhenEvaluating": ev.saysWhenEvaluating,
    "persona.techFluency": ev.techFluency, "persona.archetype": ev.archetype ?? "n/a",
    press_release: pressRelease, variant_slug: slug, variant_source: source,
    checks: checks.map(c => `- ${c.id}: ${c.question} (pass when: ${c.passCriterion})`).join("\n"),
  };
  const userTurn = scaffold.replace(/\{\{([^}]+)\}\}/g, (_, k) => slots[k.trim()] ?? "");
  const attempt = async (extra: string): Promise<unknown> => {
    const resp = await client.messages.create({
      model: args.model, max_tokens: 2048,
      system: [{ type: "text", text: persona, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: [{ type: "text", text: userTurn + extra, cache_control: { type: "ephemeral" } }] }],
    });
    return extractJson(resp.content.map(b => b.type === "text" ? b.text : "").join(""));
  };
  let parsed: unknown;
  try { parsed = await attempt(""); }
  catch (e1) {
    log(args, `parse failed ${ev.id}/${slug}: ${(e1 as Error).message} — retrying`);
    try { parsed = await attempt("\n\nReturn JSON only — no markdown, no preamble."); }
    catch (e2) { log(args, `second parse failed ${ev.id}/${slug}: ${(e2 as Error).message}`); return { evaluatorId: ev.id, variantSlug: slug, checks: [], concerns: ["[parse failure — judgment skipped]"] }; }
  }
  const obj = parsed as { checks?: unknown[]; concerns?: unknown[] };
  const judged: CheckJudgment[] = (obj.checks ?? []).map(c => {
    const x = c as { checkId?: string; status?: string; evidence?: string };
    const status = (["pass","fail","unclear"].includes(x.status ?? "") ? x.status : "unclear") as CheckStatus;
    return { checkId: x.checkId ?? "", status, evidence: (x.evidence ?? "").slice(0, 240) };
  });
  return { evaluatorId: ev.id, variantSlug: slug, checks: judged, concerns: (obj.concerns ?? []).map(c => String(c)).slice(0, 5) };
}

const passRate = (j: EvaluatorJudgment): number =>
  j.checks.length === 0 ? 0 : j.checks.reduce((a, c) => a + (c.status === "pass" ? 1 : c.status === "unclear" ? 0.5 : 0), 0) / j.checks.length;

function clusterConcerns(judgments: EvaluatorJudgment[]): { phrase: string; count: number }[] {
  const stop = new Set(["a","an","the","this","that","is","are","it","of","to","in","on","for","and","or","i","you","my"]);
  const counts = new Map<string, number>();
  for (const j of judgments) for (const c of j.concerns) {
    const toks = c.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(t => t && !stop.has(t));
    for (let n = 2; n <= 3; n++) for (let i = 0; i + n <= toks.length; i++) {
      const p = toks.slice(i, i + n).join(" "); counts.set(p, (counts.get(p) ?? 0) + 1);
    }
  }
  return [...counts.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([phrase, count]) => ({ phrase, count }));
}

function aggregate(slug: string, lead: Evaluator, judgments: EvaluatorJudgment[]): VariantScore {
  const here = judgments.filter(j => j.variantSlug === slug);
  const leadJ = here.find(j => j.evaluatorId === lead.id);
  const others = here.filter(j => j.evaluatorId !== lead.id);
  const equal = here.length === 0 ? 0 : here.reduce((a, j) => a + passRate(j), 0) / here.length;
  // Lead weighted 2x, others 1x; denominator = 2 (for lead) + others.length to normalize to [0,1].
  const leadW = here.length === 0 ? 0 : (2 * (leadJ ? passRate(leadJ) : 0) + others.reduce((a, j) => a + passRate(j), 0)) / (others.length + 2);
  return { slug, equalWeighted: equal, leadWeighted: leadW, divergence: Math.abs(equal - leadW), clusteredConcerns: clusterConcerns(here) };
}

async function pmap<T, R>(items: T[], concurrency: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length); let i = 0;
  const workers = Array.from({ length: Math.max(1, Math.min(concurrency, items.length)) }, async () => {
    while (true) { const idx = i++; if (idx >= items.length) return; out[idx] = await fn(items[idx]!); }
  });
  await Promise.all(workers);
  return out;
}

function writeMarkdown(report: RunReport, mdPath: string): void {
  const rows = report.variants.map((v, i) => `| ${i + 1} | \`${v.slug}\` | ${(v.leadWeighted * 100).toFixed(0)}% | ${(v.equalWeighted * 100).toFixed(0)}% | ${(v.divergence * 100).toFixed(0)}% | ${v.clusteredConcerns.slice(0, 3).map(c => c.phrase).join("; ") || "—"} |`);
  const detail = report.variants.map(v => {
    const judges = report.judgments.filter(j => j.variantSlug === v.slug);
    const evList = judges.map(j => `- **${j.evaluatorId}**: ${(passRate(j) * 100).toFixed(0)}% — ${j.concerns.slice(0, 2).map(c => `"${c}"`).join(", ") || "no concerns"}`).join("\n");
    return `<details><summary><code>${v.slug}</code> — lead ${(v.leadWeighted * 100).toFixed(0)}% · equal ${(v.equalWeighted * 100).toFixed(0)}%</summary>\n\n${evList}\n\n</details>`;
  }).join("\n\n");
  writeFileSync(mdPath, `# Cohort run — ${report.ts}\n\nShape: \`${report.shape}\` · Lead: ${report.leadName} · Cohort: ${report.cohortIds.length}\n\n| Rank | Slug | Lead | Equal | Δ | Top concerns |\n|---|---|---|---|---|---|\n${rows.join("\n")}\n\n## Per-variant detail\n\n${detail}\n`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!process.env.ANTHROPIC_API_KEY && !args.dryRun) die("ANTHROPIC_API_KEY not set");
  if (!existsSync(args.variantsDir) || !statSync(args.variantsDir).isDirectory()) die(`--variants-dir not a directory: ${args.variantsDir}`);
  const { pressRelease, checks } = parseGoal(args.goal, args.shape);
  const { audience, lead, caseSlug } = parseIntake(args.intake);
  const cohort: Evaluator[] = [lead, ...selectCohort(audience, args.cohortSize - 1, caseSlug)];
  const scaffoldPath = resolve(__dirname, "..", "templates", "_eval_prompts", `${args.shape}.txt`);
  if (!existsSync(scaffoldPath)) die(`missing shape scaffold: ${scaffoldPath}`);
  const scaffold = readFileSync(scaffoldPath, "utf8");
  const allSlugs = args.slugs ?? readdirSync(args.variantsDir).filter(name => {
    const p = join(args.variantsDir, name);
    return statSync(p).isDirectory() && existsSync(join(p, "page.tsx"));
  });
  if (allSlugs.length === 0) die("no variants discovered");
  log(args, `cohort: ${cohort.map(e => e.id).join(", ")}`);
  log(args, `variants (${allSlugs.length}): ${allSlugs.join(", ")}`);
  log(args, `checks (${checks.length}): ${checks.map(c => c.id).join(", ")}`);
  if (args.dryRun) {
    process.stdout.write(`Dry run.\nLead: ${lead.name} (${lead.id})\nCohort (${cohort.length}): ${cohort.map(e => e.id).join(", ")}\nChecks (${checks.length}): ${checks.map(c => c.id).join(", ")}\nVariants (${allSlugs.length}): ${allSlugs.join(", ")}\nPlanned API calls: ${cohort.length * allSlugs.length}\n`);
    return;
  }
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });
  const sources = new Map(allSlugs.map(slug => [slug, readFileSync(join(args.variantsDir, slug, "page.tsx"), "utf8")]));
  const tasks: { ev: Evaluator; slug: string }[] = [];
  for (const slug of allSlugs) for (const ev of cohort) tasks.push({ ev, slug });
  const judgments = await pmap(tasks, args.concurrency, ({ ev, slug }) =>
    evaluateVariant(client, args, ev, slug, sources.get(slug)!, pressRelease, checks, scaffold));
  const variants = allSlugs.map(slug => aggregate(slug, lead, judgments)).sort((a, b) => b.leadWeighted - a.leadWeighted);
  const report: RunReport = {
    ts: new Date().toISOString(), shape: args.shape, casePath: args.intake, goalPath: args.goal,
    cohortIds: cohort.map(e => e.id), leadName: lead.name, variants, judgments,
  };
  mkdirSync(dirname(args.output), { recursive: true });
  writeFileSync(args.output, JSON.stringify(report, null, 2));
  writeMarkdown(report, args.output.replace(/\.json$/, "") + ".md");
  process.stdout.write(`Wrote ${args.output}\n`);
}

main().catch(e => { process.stderr.write(`fatal: ${e instanceof Error ? e.message : String(e)}\n`); if (process.env.SPF_EVAL_TRACE) process.stderr.write(`${(e as Error).stack ?? ""}\n`); process.exit(1); });
