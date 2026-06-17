# UPSTREAM — Mantendo o Kit Atualizado

Este kit ensina um jeito de trabalhar com a IA, e esse "jeito" muda quando as
ferramentas mudam. Aqui mora o **segundo guarda anti-deriva**: enquanto o
`docs-lint` impede os docs do projeto de se contradizerem (deriva interna), este
arquivo combate a deriva entre o kit e as práticas externas que evoluem.

> Princípio: **isole o volátil do atemporal.** A maior parte do kit é princípio
> estável e raramente muda. O que envelhece é pontual e está listado abaixo. Ao
> revisar, mexa só nestes pontos — não reescreva o kit.

---

## Fontes canônicas (a verdade mora aqui)

Blogs e vídeos servem para **descobrir**; confirme sempre na doc oficial.

- Claude Code — práticas: `https://code.claude.com/docs/en/best-practices`
- Claude Code — CLAUDE.md / memória: `https://code.claude.com/docs/en/memory`
- Claude Code — hooks: `https://code.claude.com/docs/en/hooks-guide` (+ `/hooks` reference)
- Claude Code — subagentes: `https://code.claude.com/docs/en/sub-agents`
- Claude Code — settings/permissões: `https://code.claude.com/docs/en/settings`
- Skills — autoria: `https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices`
- Engineering blog: `https://www.anthropic.com/engineering`
- Índice geral de docs do Claude Code: `https://code.claude.com/docs/llms.txt`

## O que é volátil (revise estes pontos)

Cada item aqui depende de uma fonte externa que pode mudar. A coluna "onde"
aponta o arquivo do kit afetado.

| O que pode mudar | Onde no kit | Fonte que governa |
|---|---|---|
| Formato/eventos de hook, sintaxe do `settings.json` | `.claude/settings.json`, `scripts/precommit-docs-hook.mjs` | hooks-guide |
| Campos do frontmatter de skill (limites, regras do `name`) | `scripts/docs-lint.mjs` (invariante 4), todas as `SKILL.md` | skills best-practices |
| Campos do frontmatter de subagente (`tools`, `model`) | `.claude/agents/*.md`, `docs-lint.mjs` (aviso B) | sub-agents |
| Se o Claude Code lê `AGENTS.md` nativamente | `CLAUDE.md` (nota de portabilidade) | memory / best-practices |
| Mecanismo de regras por caminho (`.claude/rules/`, `paths:`) | `.claude/rules/_TEMPLATE.md`, `WORKFLOW.md` | memory |
| Comandos de sessão (`/clear`, `/compact`, `/rewind`, plan mode) | `WORKFLOW.md` (gestão de sessão) | best-practices |
| Modelo recomendado por papel | `.claude/agents/*.md` (campo `model`) | docs de modelos |

## O que é estável (raramente muda)

Não gaste revisão aqui, a menos que mude sua filosofia de trabalho: contexto é a
restrição central; ponteiro, não cópia; spec antes do código; tarefa pequena, uma
área por vez; função nova deixa o produto melhor, não mais pesado; skills/agentes
carregam regra, não estado; decisão de produto é humana.

## Ritual de revisão

1. Gatilho: a cada trimestre, **ou** quando sair um release grande do Claude Code.
2. Rode a skill `kit-upkeep` (a IA lê este arquivo, pesquisa as fontes canônicas
   e propõe um diff datado).
3. Revise o diff você mesmo — a IA propõe, você decide.
4. Registre uma entrada em `DECISIONS.md` ("revisão de upstream em <data>: o que
   mudou e por quê") e atualize a tabela "volátil" acima e o `CHANGELOG.md`.
5. Atualize a data abaixo.

**Última revisão de upstream:** `<AAAA-MM-DD>` · **Versão do kit:** ver `CHANGELOG.md`.
