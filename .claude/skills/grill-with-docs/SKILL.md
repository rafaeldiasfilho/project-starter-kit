---
name: grill-with-docs
description: Entrevista o humano cruzando com os docs antes de uma feature grande ou decisão sensível, levanta edge cases, UX e trade-offs, e termina escrevendo um spec. Use antes de implementar algo não-trivial.
---

# Grill With Docs

Antes de uma feature grande, a IA entrevista o humano em vez de adivinhar. Boa
especificação economiza mais tempo do que vigiar a implementação.

## Quando usar

Antes de qualquer feature não-trivial ou decisão sensível — especialmente se a
abordagem é incerta ou toca vários arquivos.

## Como conduzir

1. Comece do objetivo humano em uma frase.
2. Cruze com `CONTEXT.md` e os limites: isto pertence ao MVP? Deixa o produto
   melhor, não mais pesado? Há decisão prévia relevante em `DECISIONS.md`?
3. Entreviste cavando o que costuma ficar de fora: edge cases, estados de erro e
   vazio, UX nos momentos com peso, trade-offs, o que fica **fora de escopo**.
   Uma pergunta de cada vez; não faça perguntas óbvias.
4. Continue até cobrir o essencial.
5. Escreva o resultado em `docs/SPEC/` (use `_TEMPLATE.md`): requisitos em EARS,
   arquivos a alterar, fora de escopo, e verificação ponta a ponta.
6. Recomende começar a implementação em **sessão nova**, com contexto limpo e o
   spec como referência.

## Lembre

A IA propõe e questiona; o humano decide. O objetivo é um spec auto-contido, não
um acordo vago.
