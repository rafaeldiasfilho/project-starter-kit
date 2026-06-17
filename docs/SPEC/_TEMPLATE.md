# SPEC — `<id-curto-da-tarefa>`

Especificação **antes do código**. É o passo "especificação" do método. Curta o
suficiente para caber numa leitura; concreta o suficiente para virar tarefas
pequenas sem adivinhação. Vive em `docs/SPEC/<data>-<id>.md`.

> A especificação é a fonte de verdade da tarefa. Se a realidade durante a
> implementação contrariar o spec, **pare e atualize o spec primeiro** — não
> deixe o código divergir em silêncio.

---

## Objetivo humano

`<Uma frase: o que a pessoa quer alcançar e por quê. Não a solução técnica — o
resultado desejado.>`

## Pertence ao MVP?

`<Sim / Não — futuro. Cruzar com CONTEXT.md (§10).>`

## Confronto com os docs

`<O que CONTEXT.md/princípios dizem a respeito (§N). Isto deixa o produto melhor,
não mais pesado? Há decisão prévia relevante em DECISIONS.md?>`

## Requisitos (formato EARS)

> EARS = uma frase, um requisito testável, sem ambiguidade de gatilho e resposta.
> Padrões: **Quando** `<gatilho>`, o sistema deve `<resposta>`. · **Enquanto**
> `<estado>`, o sistema deve `<resposta>`. · **Se** `<condição de erro>`, então o
> sistema deve `<resposta>`. · O sistema deve `<requisito ubíquo, sempre válido>`.

- Quando `<…>`, o sistema deve `<…>`.
- Se `<entrada inválida / erro>`, então o sistema deve `<…>`.
- O sistema deve `<…>`.

## Fora de escopo (explícito)

`<O que esta tarefa deliberadamente NÃO faz. Evita que a IA "ajude demais".>`

## Arquivos que pretendo alterar

`<A IA lista ANTES de mexer. Uma área por vez. Se a lista crescer demais, a
tarefa é grande demais — fatie (skill task-slicing).>`

## Validação (como saber que está pronto)

`<Para cada requisito EARS acima, como verificar. Manual e/ou teste. Cruze com os
"Critérios de pronto" do WORKFLOW.md.>`

- [ ] `<requisito 1>` verificado por `<…>`
- [ ] `<requisito 2>` verificado por `<…>`
- [ ] lint · typecheck · build passam
- [ ] acessível (contraste, foco por teclado, `prefers-reduced-motion`)
- [ ] não polui a interface · não viola limites · doc atualizada se mudou decisão

## Decisão gerada?

`<Se esta tarefa firmou alguma decisão de direção, registre em DECISIONS.md e
referencie aqui.>`
