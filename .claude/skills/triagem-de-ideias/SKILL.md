---
name: triagem-de-ideias
description: Dá um veredito (Entra, Adia, Meio-termo ou Veta) a uma ideia nova cruzando com os docs, e registra em docs/IDEAS.md. Use quando surge qualquer ideia de função ou mudança, do humano ou da IA.
---

# Triagem de Ideias

Toda ideia nova recebe um veredito antes de virar trabalho ou ser descartada. A
IA recomenda cruzando com os docs; o humano decide.

## Quando usar

Sempre que surgir uma ideia de função, mudança ou melhoria.

## Como triar

1. Resuma a ideia em uma frase e marque a origem (humano ou IA).
2. Confronte com os docs: o que `CONTEXT.md` e os princípios dizem? Deixa o
   produto **melhor, não mais pesado**?
3. Dê o veredito com o porquê:
   - **Entra** — vira tarefa no `KANBAN`/`ROADMAP` + decisão em `DECISIONS.md`.
   - **Adia** — fica para depois; se for grande, vira backlog futuro.
   - **Meio-termo** — entra uma versão menor/segura: vira tarefa no `KANBAN` com
     o escopo reduzido **explícito**, e decisão em `DECISIONS.md` registrando o
     que foi cortado e por quê.
   - **Veta** — não cabe; registre o porquê para não revisitar à toa.
4. Registre a entrada datada em `docs/IDEAS.md` (origem, ideia, confronto com os
   docs, veredito, porquê, encaminhamento).

## Regra-mestra

Função nova só entra se deixa o produto melhor, não mais pesado. Na dúvida entre
Entra e Adia, Adia custa menos que desfazer.
