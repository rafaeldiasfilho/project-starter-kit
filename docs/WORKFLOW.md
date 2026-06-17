# WORKFLOW — Como Trabalhamos

Método de trabalho com IA, Git e validação. É a referência operacional do
projeto; o **o quê** do produto vive em `docs/CONTEXT.md`.

---

## A restrição que explica tudo: contexto

A janela de contexto da IA enche rápido, e a qualidade cai conforme ela enche —
a IA começa a "esquecer" instruções e a errar mais. Quase toda regra abaixo
existe para proteger esse recurso. Na prática: tarefas pequenas, contexto limpo
entre elas, e investigação pesada empurrada para subagentes.

## Método obrigatório

> contexto → especificação → tarefa pequena → implementação → validação →
> documentação → commit

A IA é **apoio de engenharia, não piloto automático**. O humano decide produto,
escopo e critério de pronto.

**Quando pular etapas:** se você consegue descrever o diff em uma frase (corrigir
um typo, renomear uma variável, ajustar um texto), faça direto — sem
especificação formal nem plano. O rito completo é para quando a abordagem é
incerta, a mudança toca vários arquivos, ou você não conhece bem o código.

## Fluxo por tarefa

1. Definir o objetivo humano da tarefa.
2. Confirmar se pertence ao MVP ou ao futuro (cruzar com `CONTEXT.md`).
3. Para tarefa não-trivial, escrever a especificação em `docs/SPEC/` (ver abaixo).
4. **Explorar antes de planejar:** peça à IA para ler os arquivos relevantes e
   responder dúvidas **sem alterar nada** (use *plan mode* do Claude Code).
5. A IA lista os arquivos que pretende alterar **antes** de mexer.
6. Autorizar apenas escopo pequeno (uma área por vez).
7. Implementar, verificando contra a especificação.
8. Rodar validações e revisar funcional e visualmente.
9. Atualizar documentação se a decisão mudou (`DECISIONS.md`).
10. Commit pequeno e claro. Só então avançar.

## Especificação antes do código (spec curto)

Para qualquer tarefa não-trivial, escreva um spec curto em `docs/SPEC/` a partir
do `docs/SPEC/_TEMPLATE.md` **antes** de implementar. Um bom spec é
auto-contido: nomeia os arquivos e interfaces envolvidos, diz o que está **fora
de escopo**, e termina com um passo de verificação ponta a ponta. Requisitos em
formato **EARS** ("Quando X, o sistema deve Y") colapsam cada item numa
afirmação testável.

Atalho poderoso: peça à IA para **te entrevistar** antes de escrever o spec —
ela levanta edge cases, UX e trade-offs que você não considerou. Feito o spec,
comece uma **sessão nova** para implementar, com contexto limpo. Skill:
`grill-with-docs`.

## Triagem de ideias (colaboração de produto)

Antes de virar tarefa, a ideia passa por **triagem**: a IA confronta com os docs
e recomenda um veredito (**Entra** / **Adia** / **Meio-termo** / **Veta**) com o
porquê; o humano decide. Regra-mestra: toda função nova deixa o produto **melhor,
não mais pesado**. Registro vivo em `docs/IDEAS.md`. Skill: `triagem-de-ideias`.

## Validação e loop fechado

```bash
<pnpm lint>        # inclui node scripts/docs-lint.mjs
<pnpm typecheck>
<pnpm build>
```

Dê à IA **um critério que ela mesma possa checar** — testes, build, ou um
screenshot para comparar. É a diferença entre uma sessão que você vigia e uma que
roda sozinha até o check passar. Por isso o spec termina com verificação: sem um
check, "parece pronto" é o único sinal, e você vira o loop de verificação.

Build passando **não** significa experiência funcionando — teste o fluxo
manualmente. Estilo de código é trabalho de **linter/formatter**, nunca da IA nem
de revisão manual; configure-os e deixe a IA focar na lógica.

Opção de reforço: um **hook `Stop`** que roda o check e impede a IA de encerrar a
vez até passar — garantia determinística, não conselho.

## Subagentes e revisão em contexto fresco

Como o contexto é a restrição central, **subagentes** são uma das ferramentas
mais fortes: a IA delega investigação ("use um subagente para investigar X"),
que explora em contexto separado e devolve só um resumo, sem entupir a conversa
principal.

Para revisão, prefira **contexto fresco** (padrão Writer/Reviewer): quem revê o
diff não deve ser a mesma sessão que o escreveu — uma sessão nova não fica
enviesada a favor do próprio código. Peça à revisão para apontar só lacunas que
afetam correção ou os requisitos, não preferências de estilo.

## Documentação sem deriva (docs-lint + curador)

A documentação é derivada e mora em vários lugares; sem disciplina, apodrece.
Duas camadas evitam isso, e nenhuma depende de memória:

- **Camada mecânica — `docs-lint`** (`scripts/docs-lint.mjs`, roda no lint):
  invariantes determinísticas — skills/subagentes listados no índice e existentes
  em disco (sem zumbis), links `.md` válidos, frontmatter válido, refs `§N`
  válidas, e **skills/agentes sem estado**. Um hook **bloqueia `git commit`** se
  falhar.
- **Camada semântica — `docs-context-curator`**: o que script nenhum pega
  (contradições, duplicação de sentido). Convocado ao **fechar fase** ou ao
  sentir conflito.

Princípio que sustenta tudo: **skills e subagentes carregam regra, não estado.**
Status ("já existe / falta X") vive só no código + `ROADMAP`/`KANBAN`.

## CLAUDE.md: enxuto e em camadas

O `CLAUDE.md` entra em **toda** sessão — cada linha compete por atenção, e um
arquivo inchado faz a IA ignorar instruções. Regra para cada linha: "remover isso
faria a IA errar?" Se não, corte. Detalhe específico vai para os docs (a IA lê
sob demanda), não para o `CLAUDE.md`.

Em **monorepo**, use dois níveis: um `CLAUDE.md` na raiz (convenções
compartilhadas) e um por package (`apps/web/CLAUDE.md`) com o que é específico
dali — o Claude Code lê do diretório atual para cima e junta os dois. Isso evita o
principal modo de falha em monorepo: misturar convenções de um package no outro.
Para regras que valem só em certos arquivos, prefira `.claude/rules/` com escopo
por caminho — carregam só onde se aplicam.

## Telas/momentos importantes → processo de variações

Antes de uma **tela principal** ou de qualquer **momento com peso emocional**
(onboarding, conclusão, estados vazios acolhedores): **3 variações estáticas →
escolher → 4ª refinada → revisar com o humano → só então implementar**, em
mock/`design-lab`, sem banco. Registrar em `DECISIONS.md`.

> Na dúvida se uma tela "conta", trate como se contasse — o custo das variações é
> baixo e elas evitam fixar um visual ruim cedo demais.

## Git

- Branch por tarefa; nunca commitar/empurrar sem permissão.
- Revisar `git diff` antes do commit; evitar `git add .` sem revisar.
- PRs pequenos e focados, um tema por PR.
- Commits claros: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`. Evitar
  "update", "final", "arruma tudo".
- Não rodar comandos destrutivos (`rm -rf`, `git reset --hard`, force push, `drop
  table`) sem entender e autorizar.

### Trabalho paralelo (worktrees) — quando precisar

Para tocar duas frentes sem perder contexto (ex.: hotfix urgente no meio de uma
feature), use **git worktrees**: cada sessão num diretório/branch isolado, sem
conflito de arquivos. Duas regras evitam a única dor real:

- **Delimite por módulo, não por tarefa** — assim duas sessões nunca editam o
  mesmo arquivo (a fronteira do filesystem impede).
- **Rebase, não merge, entre worktrees** — merge polui o histórico e confunde a
  IA quando ela lê o `git log`.

Comece com no máximo duas sessões paralelas; mais que isso, o custo de revisão
supera o ganho.

## Gestão de sessão (higiene de contexto)

- `/clear` entre tarefas **não relacionadas** — contexto antigo irrelevante
  degrada o resultado.
- Corrigiu a IA duas vezes no mesmo ponto sem sucesso? O contexto está poluído
  por tentativas falhas. `/clear` e recomece com um prompt melhor que incorpore o
  que você aprendeu — quase sempre supera uma sessão longa cheia de correções.
- Não misture tarefas na mesma sessão ("pia de cozinha"). Investigação ampla vai
  para subagente, não para o contexto principal.

## Ambiente

`<Descreva o ambiente — ex.: Dev Container para ferramentas previsíveis.>` Nunca
commitar `.env`, `node_modules/` ou caches. Segredos nunca em prompt.

## Limites que exigem autorização explícita

`<Liste os limites do seu projeto — banco/auth/RLS/storage, migrações, deploy,
integrações reais, qualquer promessa que você não pode cumprir.>`

## Política de erro da IA

Erro da IA vira melhoria de contexto: explicar o erro, atualizar a
documentação/regra se necessário, pedir correção pequena e revalidar — sem
gambiarra e sem mudanças enormes para um erro pequeno. Se uma regra do `CLAUDE.md`
é ignorada com frequência, o arquivo provavelmente está longo demais; pode também
virar um **hook** (determinístico) em vez de instrução (conselho).

## Critérios de pronto

Respeita o contexto · não polui a interface · não quebra o build · testado
minimamente · não prejudica dados nem viola segurança · **acessível** (contraste,
foco visível por teclado, `prefers-reduced-motion`, áreas clicáveis reais) ·
documentado se mudou decisão · passou lint/typecheck/build · commit claro.
