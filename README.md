# Project Starter Kit — Jeito de Trabalhar com IA

Kit portátil para **semear um projeto novo** com o mesmo método, disciplina e
guardas amadurecidos. Não é um framework de código — é um **sistema de trabalho**:
método, regras de Git, estrutura de documentação viva e um conjunto de
skills/subagentes do Claude Code que organizam o trabalho sem virar burocracia.

> Os blocos marcados como **`> Exemplo (projeto de leitura)`** vêm de um projeto
> ilustrativo. São ilustração, não regra — adapte ou apague ao semear o novo.

---

## Princípio que sustenta tudo

1. **A IA é apoio de engenharia, não piloto automático.** O humano decide
   produto, escopo e critério de pronto.
2. **Método obrigatório:** contexto → especificação → tarefa pequena →
   implementação → validação → documentação → commit.
3. **Contexto é a restrição central.** A janela da IA enche rápido e a qualidade
   cai; tarefas pequenas e contexto limpo entre elas protegem o resultado.
4. **Toda função nova precisa deixar o produto melhor, não mais pesado.**
5. **Skills e subagentes carregam regra, não estado.** Status do produto vive no
   código + `ROADMAP`/`KANBAN`; assim a regra não apodrece quando o produto anda.
6. **Documentação derivada apodrece sem guarda.** Há três camadas anti-deriva:
   mecânica (`docs-lint` + hook), semântica (subagente curador) e **externa**
   (`UPSTREAM.md` + `kit-upkeep`, contra a defasagem do kit frente às práticas).
7. **Ponteiro, não cópia.** Um lugar tem a verdade; os outros apontam para ele.

## Como semear um projeto novo

1. Copie este kit para a raiz do novo repositório.
2. **Renomeie e preencha** `CLAUDE.md` — é o que o Claude Code lê primeiro.
   Mantenha-o **enxuto**: só o que vale em toda sessão; o detalhe vive nos docs.
3. Escreva o **contexto mestre** em `docs/CONTEXT.md` (essência, público, o que o
   produto NÃO deve virar, o MVP). É o documento-fonte; tudo deriva dele.
4. Confirme `CONTEXT_FILE` e `INDEX_FILE` no topo de `scripts/docs-lint.mjs`. O
   padrão é `docs/CONTEXT.md` e `docs/SKILLS_AND_AGENTS.md`; só altere se renomear.
5. Ative o hook: confirme `.claude/settings.json` (já traz o `PreToolUse`
   registrado) e que `node scripts/docs-lint.mjs` roda no seu `lint`.
6. Revise **skills e subagentes** em `.claude/`: mantenha os genéricos, apague o
   que não usar, crie os específicos do seu domínio **só quando houver uso real**.
7. Em **monorepo**: o `CLAUDE.md` da raiz traz convenções compartilhadas; crie um
   `CLAUDE.md` por package (veja `apps/web/CLAUDE.md`) com o que é específico dali.
8. Comece pequeno. Uma fatia por vez.

## O que tem aqui

| Arquivo | Papel |
|---|---|
| `CLAUDE.md` | Instruções-mestras que o Claude Code lê primeiro. Enxuto, aponta para os docs. |
| `apps/web/CLAUDE.md` | Template do segundo nível de `CLAUDE.md` para monorepo (por package). |
| `docs/WORKFLOW.md` | O método — Git, validação, anti-deriva, sessão/contexto, critério de pronto. |
| `docs/CONTEXT.md` | Esqueleto do contexto mestre (a fonte de verdade do produto). |
| `docs/SPEC/_TEMPLATE.md` | Especificação de tarefa antes do código (requisitos em EARS). |
| `docs/SKILLS_AND_AGENTS.md` | Índice e política do sistema de skills/subagentes. |
| `docs/ROADMAP.md` `KANBAN.md` `DECISIONS.md` `IDEAS.md` | Documentos vivos: fases, tarefas (com limite de WIP), decisões, funil de ideias. |
| `docs/UPSTREAM.md` | Como manter o kit atualizado frente às práticas que mudam. |
| `scripts/docs-lint.mjs` | Guarda mecânico contra deriva de documentação. |
| `scripts/precommit-docs-hook.mjs` | Bloqueia `git commit` se a documentação estiver fora de sincronia. |
| `.claude/settings.json` | Registro do hook de pré-commit. |
| `.claude/skills/` | Skills reutilizáveis (fatiar, atualizar contexto, checklist, entrevista, triagem, upkeep). |
| `.claude/agents/` | Subagentes: curador de docs e guardião de produto (com `tools`/`model`). |
| `.claude/rules/` | Regras com escopo por caminho (`paths:`) — carregam só onde se aplicam. |
| `CHANGELOG.md` | Versão do kit; o que muda entre versões. |

## Mantendo o kit atualizado

O ecossistema do Claude Code muda rápido. Para o kit não defasar:

- **Isole o volátil.** `docs/UPSTREAM.md` lista o que depende de fonte externa
  (sintaxe de hooks, frontmatter, etc.) e qual fonte canônica governa cada ponto.
- **Audite com a própria IA.** A skill `kit-upkeep` faz a IA ler o `UPSTREAM.md`,
  pesquisar as fontes oficiais e propor um diff datado.
- **Registre datado.** Cada revisão vira entrada em `DECISIONS.md` e linha no
  `CHANGELOG.md`. O gatilho é humano: a cada trimestre, ou em release grande.
- **Versione o kit.** Mantido como *template repository*, projetos novos nascem
  da versão atual; mudanças de processo (scripts, skills) propagam entre projetos,
  conteúdo de produto não.

## Por que isso existe

Cada erro da IA vira melhoria de contexto, não gambiarra. Cada decisão sai da
conversa e entra no repositório. Cada documento tem um guarda que impede que ele
apodreça em silêncio — inclusive o próprio kit. O resultado é um projeto que se
mantém coerente mesmo crescendo, e um próximo projeto que já começa maduro.
