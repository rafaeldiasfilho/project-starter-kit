# DECISIONS — Registro de Decisões

Log append-only de decisões de produto, escopo, técnicas e de processo. Quando
uma decisão muda a direção, ela sai da conversa e entra aqui — **datada**, com o
porquê. Decisões visuais detalhadas podem ter um arquivo próprio
(`VISUAL_DECISIONS.md`).

> Não reescreva o passado: se uma decisão é revertida, adicione uma nova entrada
> que a substitui e referencie a anterior. O histórico conta a história.

---

## <AAAA-MM-DD> — <título curto da decisão>

**Contexto:** `<o que motivou a decisão; o que estava em jogo.>`

**Decisão:** `<o que foi decidido, de forma inequívoca.>`

**Porquê:** `<a razão — cruzada com CONTEXT.md (§N) quando aplicável.>`

**Consequências:** `<o que muda no produto/escopo/docs; tarefas geradas.>`

---

## <AAAA-MM-DD> — Adoção do método e da estrutura deste kit (exemplo)

> Entrada de exemplo, para mostrar o formato preenchido. Adapte ou apague.

**Contexto:** Início do projeto. Preciso de um método de trabalho com a IA que
não vire bagunça nem burocracia, e que mantenha a documentação coerente conforme
o projeto cresce.

**Decisão:** Adotar este Project Starter Kit — método contexto → especificação →
tarefa pequena → implementação → validação → documentação → commit; docs vivos
como fonte de verdade; `docs-lint` + hook de commit como guarda mecânico; e o
subagente curador como guarda semântico.

**Porquê:** A IA é apoio de engenharia, não piloto automático; cada erro vira
melhoria de contexto, não gambiarra. Cruza com `CONTEXT.md` §3 (toda função nova
deixa o produto melhor, não mais pesado).

**Consequências:** Estrutura de `docs/`, `.claude/` e `scripts/` criada. Próximo
passo: preencher `CONTEXT.md` com a essência do produto.

---

<!-- Próximas decisões entram acima desta linha, mais recente no topo. -->
