# CHANGELOG — Project Starter Kit

Formato: [Keep a Changelog](https://keepachangelog.com/). O kit é versionado
para que projetos novos nasçam sempre da versão atual, e para que mudanças de
processo possam ser propagadas entre projetos já semeados.

> Conteúdo de **produto** (`CONTEXT.md` etc.) é único de cada projeto e não se
> propaga. O que se propaga entre projetos é **processo**: `scripts/`, skills
> genéricas, regras de `WORKFLOW.md`.

---

## [Unreleased]
- `<Mudanças em andamento antes do próximo release.>`

## [1.0.0] — <AAAA-MM-DD>

### Adicionado
- Estrutura base: `CLAUDE.md`, `docs/` (CONTEXT, WORKFLOW, ROADMAP, KANBAN,
  DECISIONS, IDEAS, SKILLS_AND_AGENTS, UPSTREAM), `scripts/` (docs-lint +
  hook de pré-commit), `.claude/` (skills, agents, rules, settings).
- `docs/SPEC/_TEMPLATE.md` — especificação de tarefa com requisitos em EARS.
- Padrão de `CLAUDE.md` em dois níveis para monorepo (raiz + por package).
- `.claude/rules/` — regras com escopo por caminho (`paths:`).
- `docs/UPSTREAM.md` + skill `kit-upkeep` — guarda contra deriva externa.
- `docs-lint`: checagem reversa (anti-zumbi), varredura da raiz, validação de
  frontmatter de skill (formato do `name`, limites, palavras reservadas),
  separação erro/aviso.

### Notas
- O Claude Code lê `CLAUDE.md`, não `AGENTS.md`. Para multi-ferramenta, importe
  `@AGENTS.md` dentro do `CLAUDE.md` em vez de manter dois arquivos.
