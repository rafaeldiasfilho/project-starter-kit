---
name: context-update
description: Atualiza a documentação derivada após uma decisão nova, sem duplicar nem contradizer o que já existe. Use depois de fechar uma decisão de produto, escopo, técnica ou de processo.
---

# Context Update

Decisão que fica na conversa apodrece. Quando uma decisão muda a direção, ela
entra na documentação — no lugar certo, uma vez só.

## Quando usar

Logo após fechar uma decisão que altera produto, escopo, arquitetura ou processo.

## Como atualizar

1. Identifique o lugar canônico do fato. Status de produto vai para
   `ROADMAP`/`KANBAN`; o "porquê" datado vai para `DECISIONS.md`; a essência e os
   limites vão para `CONTEXT.md`.
2. Registre a decisão em `DECISIONS.md` (datada, com contexto, decisão, porquê,
   consequências). Se reverte algo, referencie a entrada anterior — não reescreva
   o passado.
3. Ajuste a seção afetada do `CONTEXT.md` se a essência ou os limites mudaram.
4. Propague para tarefas: o que vira trabalho entra no `KANBAN`/`ROADMAP`.
5. Não copie o mesmo texto em vários arquivos. Prefira **ponteiro**: um lugar tem
   a verdade, os outros apontam.
6. Rode o `docs-lint` para confirmar que nada ficou quebrado ou contraditório.

## Evite

Duplicar conteúdo entre arquivos · deixar status de produto dentro de
skill/agente · descrever o passado como se nunca tivesse sido diferente.
