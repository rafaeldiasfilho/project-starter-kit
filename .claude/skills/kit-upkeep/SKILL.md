---
name: kit-upkeep
description: Audita o kit contra as práticas atuais de uso do Claude Code, pesquisando as fontes canônicas, e propõe um diff datado com entrada em DECISIONS.md. Use periodicamente ou após um release grande do Claude Code.
---

# Kit Upkeep

O jeito de trabalhar com a IA muda quando as ferramentas mudam. Esta skill
combate a deriva externa: mantém o kit alinhado com as práticas atuais, usando a
própria IA para auditar.

## Quando usar

A cada trimestre, **ou** quando sair um release grande do Claude Code, ou quando
você notar que uma instrução do kit não bate mais com a ferramenta.

## Como auditar

1. Leia `docs/UPSTREAM.md`: ele lista as fontes canônicas e os pontos voláteis
   do kit (o que pode mudar e onde).
2. Pesquise as fontes canônicas (busca na web), priorizando a doc oficial da
   Anthropic sobre blogs e vídeos. Use blogs só para descobrir; confirme no oficial.
3. Para cada ponto volátil da tabela do `UPSTREAM.md`, compare o estado do kit
   com a fonte. Anote divergências concretas.
4. Não toque no que é estável (princípios de trabalho) a menos que a filosofia
   tenha mudado de fato.
5. Proponne um **diff datado**: o que mudar, em qual arquivo, e por quê — com a
   fonte que justifica. A IA propõe; o humano decide.
6. Após aprovação: registre em `DECISIONS.md` ("revisão de upstream em <data>"),
   atualize a tabela e a data em `UPSTREAM.md`, e some uma entrada no `CHANGELOG.md`.

## Regra

A IA reúne evidência e propõe; a decisão de mudar o kit é humana. Mudança sem
fonte canônica que a sustente não entra.
