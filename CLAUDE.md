# <NOME DO PROJETO>

`<NOME DO PROJETO>`, em `<monorepo | repositório único>`.

> Este arquivo entra em **toda** sessão do Claude Code. Por isso é curto e contém
> só o que vale **sempre**. O detalhe vive nos docs abaixo — leia o relevante
> antes de agir, não copie o conteúdo para cá. **Ponteiro, não cópia.**

## Mapa do projeto (leia sob demanda)

- `docs/CONTEXT.md` — **fonte de verdade do produto** (essência, público, MVP, o
  que NÃO virar). Leia antes de qualquer decisão de produto ou escopo.
- `docs/WORKFLOW.md` — método, Git, validação, anti-deriva, critério de pronto.
  Leia antes de implementar.
- `docs/ROADMAP.md` + `docs/KANBAN.md` — onde o projeto está **agora**. Status do
  produto vive aqui e no código, **nunca** neste arquivo.
- `docs/DECISIONS.md` — log de decisões. Consulte antes de revisitar algo decidido.
- `docs/IDEAS.md` — funil de triagem de ideias.
- `docs/SKILLS_AND_AGENTS.md` — índice de skills e subagentes disponíveis.
- `docs/SPEC/` — especificações de tarefa/feature (formato em `WORKFLOW.md`).

## Stack e estrutura

`<Topologia do repositório: o que é cada app e cada package compartilhado, e
onde mora cada coisa. Em monorepo, este mapa é essencial.>`

- `docs/` — produto, arquitetura, decisões
- `.claude/skills/` — skills reutilizáveis · `.claude/agents/` — subagentes ·
  `.claude/rules/` — regras com escopo por caminho (carregam só onde se aplicam)

## Como verificar mudanças

```bash
<pnpm lint>        # inclui node scripts/docs-lint.mjs
<pnpm typecheck>
<pnpm build>
```

Build passando **não** é experiência funcionando — teste o fluxo. Estilo de
código é trabalho de **linter/formatter**, não deste arquivo nem de revisão
manual.

## Método (detalhe em WORKFLOW.md)

> contexto → especificação → tarefa pequena → implementação → validação →
> documentação → commit

A IA é apoio de engenharia, não piloto automático. O humano decide produto,
escopo e critério de pronto. Se você consegue descrever o diff numa frase, pule a
especificação formal e faça direto.

## Regras absolutas (valem sempre, sem exceção)

- Não tocar em `<banco, auth, RLS, storage, migrações, deploy, integrações
  reais>` sem autorização explícita. (Lista completa em `WORKFLOW.md`.)
- Uma área por vez. Não mexer em múltiplas frentes no mesmo passo.
- Antes de implementar, liste os arquivos que pretende alterar e explique o plano.
- Nenhum commit, push ou comando destrutivo (`rm -rf`, `reset --hard`, force
  push, `drop table`) sem permissão.
- Não criar função só porque é possível. Toda função nova deixa o produto
  **melhor, não mais pesado**.

<!-- Portabilidade: o Claude Code lê este arquivo, não AGENTS.md. Para usar
     outras ferramentas (Codex, Cursor) no mesmo repo, crie um AGENTS.md com as
     regras-base e importe-o aqui com `@AGENTS.md` — nunca mantenha dois arquivos
     editados à mão, eles divergem. -->
