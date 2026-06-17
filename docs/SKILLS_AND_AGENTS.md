# SKILLS_AND_AGENTS — Skills e Subagentes do Projeto

Índice da arquitetura `.claude/` e política de uso.

> Skills e subagentes existem para **reduzir bagunça, não criar burocracia**.
> Criamos aos poucos, só com uso real. Não chamar todos sempre.
>
> **Importante:** o `docs-lint` exige que toda skill/subagente em `.claude/`
> esteja listada nas tabelas abaixo (e vice-versa — entradas órfãs viram erro).
> Ao criar ou remover um, atualize aqui.
>
> Este arquivo **não** é o `AGENTS.md` (padrão aberto lido por outras
> ferramentas). É o índice interno das extensões do Claude Code deste projeto.

---

## Skills (`.claude/skills/`)

| Skill | Quando usar |
|---|---|
| `task-slicing` | Antes de implementar pedido grande/vago — quebrar em fatias pequenas e testáveis. |
| `context-update` | Após uma decisão nova, para atualizar a documentação sem duplicar/contradizer. |
| `release-checklist` | Ao final de uma tarefa, antes de "pronto"/commit — valida build, lint, tipos, UX, acessibilidade e docs. |
| `grill-with-docs` | Antes de feature grande ou decisão sensível — entrevistar cruzando com os docs e escrever o spec. |
| `triagem-de-ideias` | Quando surge uma ideia nova — dar veredito (Entra/Adia/Meio-termo/Veta) e registrar em `docs/IDEAS.md`. |
| `kit-upkeep` | Periodicamente ou após release grande do Claude Code — auditar o kit contra as práticas atuais (`docs/UPSTREAM.md`). |

## Subagentes (`.claude/agents/`)

Subagentes rodam em **contexto isolado**, com `tools` e `model` próprios no
frontmatter — restringir as ferramentas mantém cada um focado e seguro.

| Subagente | Quando usar |
|---|---|
| `docs-context-curator` | Manter docs vivos e sem contradição; auditar duplicação/conflito de sentido. |
| `product-guardian` | Proteger a essência e o escopo ao avaliar feature nova, monetização ou redesign de telas. |

## Regras por caminho (`.claude/rules/`)

Para instruções que valem só em parte do repositório, use regras com `paths:` —
elas entram no contexto apenas quando a IA edita arquivos que casam com o glob.
Não precisam estar neste índice, mas seguem a mesma regra: carregam **regra, não
estado**. Template em `.claude/rules/_TEMPLATE.md`.

## Como combinar (exemplos)

- Surgiu uma ideia nova → skill `triagem-de-ideias` (veredito em `docs/IDEAS.md`);
  se aprovada, vira tarefa.
- Feature grande → skill `grill-with-docs` (entrevista + spec), com
  `product-guardian` avaliando o espírito do produto.
- Terminou uma tarefa com decisão nova → skill `context-update` +
  `docs-context-curator` no fechamento de fase.
- Pedido amplo ("crie a tela X") → skill `task-slicing`, depois o processo de
  variações descrito em `WORKFLOW.md`.

## Anti-deriva (docs sempre coerentes)

- **`docs-lint`** (`scripts/docs-lint.mjs`, no lint): guarda mecânico — toda
  skill/subagente listado aqui e existente em disco (sem zumbis), links `.md`
  válidos, frontmatter ok, skills/agentes **sem estado**, refs `§N` válidas. Um
  hook bloqueia `git commit` se falhar.
- **`docs-context-curator`**: guarda semântico (contradições/duplicação). No
  fechamento de fase.
- **`docs/UPSTREAM.md` + `kit-upkeep`**: guarda contra deriva **externa** — mantém
  o kit alinhado com as práticas atuais de usar o Claude Code.
- **Princípio:** skills e subagentes carregam **regra, não estado**. Status do
  produto vive em `ROADMAP`/`KANBAN`/código. Detalhes em `WORKFLOW.md`.

## Regras

- Um subagente/skill só existe se tiver responsabilidade clara e uso real.
- Limites que exigem autorização explícita valem para todos (ver `WORKFLOW.md`).
- Decisão de produto é humana; agentes organizam, avaliam e executam fatias pequenas.

## Próximas levas (criar quando houver uso real)

`<Liste aqui candidatos a skills/subagentes específicos do seu domínio, para
criar sob demanda — não antes.>`
