#!/usr/bin/env node
// docs-lint — guarda mecânico contra deriva de documentação.
// Checa invariantes determinísticas (o que script pega; o resto é do
// docs-context-curator). Silencioso no sucesso; falha com lista clara.
//
// Erros (bloqueiam commit) vs Avisos (informam, não bloqueiam).
//
// Invariantes (erro):
//  1. Toda skill em .claude/skills/ aparece no índice (por nome exato).
//  2. Todo subagente em .claude/agents/ aparece no índice (por nome exato).
//  3. Verso de 1 e 2: todo nome citado no índice existe em .claude/ (sem zumbis).
//  4. Frontmatter de skill: name == pasta, formato válido (minúsculas/números/
//     hifens, <=64, sem "anthropic"/"claude"), description não-vazia (<=1024).
//  5. Frontmatter de agente: name + description não-vazias.
//  6. Links markdown ](*.md) em docs/ E na raiz apontam para arquivo existente.
//  7. Skills/agentes carregam REGRA, não ESTADO.
//  8. Refs "§N" em docs/ E na raiz apontam para seção existente do contexto.
//  9. O arquivo de contexto (CONTEXT_FILE) existe.
//
// Avisos:
//  A. description em 1ª/2ª pessoa (deve ser 3ª pessoa: "Faz X. Use quando…").
//  B. Subagente sem "tools" no frontmatter (recomendado restringir ferramentas).
//
// Ajuste CONTEXT_FILE e INDEX_FILE para os arquivos do seu projeto.

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname, resolve } from "node:path";

const CONTEXT_FILE = "docs/CONTEXT.md";            // contexto mestre do projeto
const INDEX_FILE = "docs/SKILLS_AND_AGENTS.md";    // índice de skills/subagentes
const RESERVED = ["anthropic", "claude"];          // proibidos no name de skill

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const read = (p) => readFileSync(p, "utf8");
const listDir = (p) => (existsSync(p) ? readdirSync(p) : []);

// --- frontmatter mínimo (name/description/tools/…) ---
function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  const fm = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].trim();
  }
  return fm;
}

// nomes citados nas tabelas do índice (coluna 1, em `crase` ou não)
function namesInIndex(text) {
  const names = new Set();
  for (const m of text.matchAll(/^\|\s*`?([a-z0-9][a-z0-9-]*)`?\s*\|/gm))
    names.add(m[1]);
  return names;
}

const index = existsSync(INDEX_FILE) ? read(INDEX_FILE) : "";
if (!existsSync(INDEX_FILE))
  err(`Índice "${INDEX_FILE}" não encontrado. Ajuste INDEX_FILE ou crie o arquivo.`);
const listedNames = namesInIndex(index);
const realNames = new Set();

// --- 1 + 4. skills ↔ índice + frontmatter ---
const skillsDir = ".claude/skills";
for (const name of listDir(skillsDir)) {
  const skillPath = join(skillsDir, name, "SKILL.md");
  if (!existsSync(skillPath)) {
    err(`Skill "${name}" sem SKILL.md.`);
    continue;
  }
  realNames.add(name);
  const fm = frontmatter(read(skillPath));

  if (!fm || !fm.name) err(`Skill "${name}": frontmatter sem "name".`);
  else {
    if (fm.name !== name)
      err(`Skill "${name}": name ("${fm.name}") difere da pasta.`);
    if (!/^[a-z0-9][a-z0-9-]*$/.test(fm.name))
      err(`Skill "${name}": name deve ser minúsculas/números/hifens.`);
    if (fm.name.length > 64)
      err(`Skill "${name}": name excede 64 caracteres.`);
    if (RESERVED.some((r) => fm.name.toLowerCase().includes(r)))
      err(`Skill "${name}": name não pode conter ${RESERVED.join("/")}.`);
  }

  if (!fm || !fm.description) err(`Skill "${name}": frontmatter sem "description".`);
  else {
    if (fm.description.length > 1024)
      err(`Skill "${name}": description excede 1024 caracteres.`);
    if (/\b(eu posso|você pode|i can|you can|posso te ajudar)\b/i.test(fm.description))
      warn(`Skill "${name}": description parece 1ª/2ª pessoa. Use 3ª: "Faz X. Use quando…".`);
  }

  if (!listedNames.has(name) && !index.includes(name))
    err(`Skill "${name}" não está listada em ${INDEX_FILE}.`);
}

// --- 2 + 5. agentes ↔ índice + frontmatter ---
const agentsDir = ".claude/agents";
for (const file of listDir(agentsDir)) {
  if (!file.endsWith(".md")) continue;
  const name = file.replace(/\.md$/, "");
  realNames.add(name);
  const fm = frontmatter(read(join(agentsDir, file)));

  if (!fm || !fm.name) err(`Agente "${name}": frontmatter sem "name".`);
  if (!fm || !fm.description) err(`Agente "${name}": frontmatter sem "description".`);
  if (fm && !fm.tools)
    warn(`Agente "${name}": sem "tools" no frontmatter — recomendado restringir as ferramentas que ele pode usar.`);

  if (!listedNames.has(name) && !index.includes(name))
    err(`Agente "${name}" não está listado em ${INDEX_FILE}.`);
}

// --- 3. verso: nomes citados no índice que não existem em disco (zumbis) ---
for (const name of listedNames) {
  if (!realNames.has(name))
    err(`${INDEX_FILE} cita "${name}", que não existe em .claude/skills/ nem .claude/agents/. Remova a entrada ou crie o item.`);
}

// --- arquivos .md a varrer: docs/ + raiz (CLAUDE.md, README.md, etc.) ---
function mdFiles() {
  const out = [];
  for (const f of listDir("docs"))
    if (f.endsWith(".md")) out.push(join("docs", f));
  for (const f of listDir("."))
    if (f.endsWith(".md") && statSync(f).isFile()) out.push(f);
  return out;
}

// --- 6. links markdown para *.md ---
const linkRe = /\]\(([^)]+?\.md)(#[^)]*)?\)/g;
for (const filePath of mdFiles()) {
  const text = read(filePath);
  for (const m of text.matchAll(linkRe)) {
    const target = m[1];
    if (/^https?:\/\//.test(target)) continue;
    if (!existsSync(resolve(dirname(filePath), target)))
      err(`${filePath}: link para arquivo inexistente "${target}".`);
  }
}

// --- 7. skills/agentes sem estado mutável ---
const stateSmells = [
  /estado atual/i,
  /ainda não existe[m]?/i,
  /\(Fase \d+\)/i,
  /em desenvolvimento/i,
  /não implementad[ao]/i,
  /fase atual/i,
  /\bTODO\b/,
];
for (const [dir, kind] of [[skillsDir, "skill"], [agentsDir, "agente"]]) {
  const files = [];
  for (const entry of listDir(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) {
      const sp = join(p, "SKILL.md");
      if (existsSync(sp)) files.push(sp);
    } else if (entry.endsWith(".md")) files.push(p);
  }
  for (const p of files) {
    const text = read(p);
    for (const re of stateSmells) {
      const hit = text.match(re);
      if (hit)
        err(`${kind} ${p}: contém estado ("${hit[0]}"). Skills/agentes carregam regra, não estado — mova status para ROADMAP/KANBAN/código.`);
    }
  }
}

// --- 8 + 9. refs §N apontam para seção existente do contexto ---
if (!existsSync(CONTEXT_FILE)) {
  err(`Arquivo de contexto "${CONTEXT_FILE}" não encontrado. Ajuste CONTEXT_FILE ou crie o arquivo.`);
} else {
  const sections = new Set();
  for (const m of read(CONTEXT_FILE).matchAll(/^##\s+(\d+)\./gm))
    sections.add(Number(m[1]));
  if (sections.size) {
    const maxSection = Math.max(...sections);
    for (const filePath of mdFiles()) {
      const text = read(filePath);
      for (const m of text.matchAll(/§(\d+)/g)) {
        const n = Number(m[1]);
        if (!sections.has(n))
          err(`${filePath}: ref "§${n}" não existe no contexto (seções vão até §${maxSection}).`);
      }
    }
  }
}

// --- saída ---
if (warnings.length) {
  console.warn(`\n⚠ docs-lint: ${warnings.length} aviso(s):`);
  for (const w of warnings) console.warn(`  • ${w}`);
}
if (errors.length) {
  console.error(`\n✗ docs-lint: ${errors.length} problema(s) de documentação:\n`);
  for (const e of errors) console.error(`  • ${e}`);
  console.error("");
  process.exit(1);
}
console.log("✓ docs-lint: documentação coerente.");
