# <nome do app/package> — instruções locais

> **Padrão de dois níveis (monorepo).** O Claude Code lê do diretório atual para
> cima: ao trabalhar aqui, ele junta o `CLAUDE.md` da raiz (convenções
> compartilhadas) **com este arquivo** (o que é específico deste package). Aqui
> entra só o que **difere** da raiz — não repita o que já está lá.

## O que é

`<Papel deste app/package no monorepo, em uma frase.>`

## Stack específica

`<Framework, libs e versões próprias deste package, se diferirem da raiz. Ex.:
Next.js (App Router), Tailwind, shadcn/ui.>`

## Convenções locais (só o que difere da raiz)

`<Padrões de componente, organização de pastas, nomenclatura próprios daqui.
Mantenha curto. Se uma regra só vale para certos arquivos, prefira uma regra com
escopo por caminho em `.claude/rules/` em vez de inflar este arquivo.>`

## Comandos locais

`<Comandos que rodam a partir deste diretório, se houver — dev server, testes
do package, etc.>`

## Gotchas

`<Comportamentos não óbvios deste package que já causaram erro antes.>`
