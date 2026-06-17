---
name: task-slicing
description: Quebra um pedido grande ou vago em fatias pequenas, independentes e testáveis antes de implementar. Use quando o escopo passa de uma área, a abordagem é incerta, ou a lista de arquivos a alterar fica longa.
---

# Task Slicing

Pedido grande vira erro grande. Antes de implementar algo amplo, fatie.

## Quando usar

- O pedido toca mais de uma área (banco, UI, API ao mesmo tempo).
- A abordagem ainda é incerta.
- A lista de arquivos a alterar passa de um punhado.

## Como fatiar

1. Reescreva o objetivo humano em uma frase: o resultado desejado, não a solução.
2. Liste as fatias possíveis. Cada fatia entrega algo verificável sozinho.
3. Ordene por dependência e risco; comece pela menor que prova a direção.
4. Para cada fatia, garanta um critério de verificação (teste, build, fluxo manual).
5. Leve **uma** fatia por vez ao fluxo de implementação. As demais viram tarefas
   no `KANBAN`.

## Sinais de fatia boa

Cabe numa especificação curta · uma área só · tem um "pronto" objetivo · pode ser
commitada sem quebrar o resto.
