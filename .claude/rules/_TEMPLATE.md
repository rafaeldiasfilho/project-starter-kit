---
paths:
  - "<glob, ex.: apps/web/src/api/**/*.ts>"
  - "<outro glob opcional>"
---

# <Título da regra — ex.: Camada de API>

> **Regra com escopo por caminho.** Este arquivo só entra no contexto quando o
> Claude edita um arquivo que casa com os `paths` acima. Em outras tarefas, ele
> não consome contexto. É o jeito mais granular de progressive disclosure — ideal
> para regras que valem só numa parte do monorepo.
>
> Como tudo em `.claude/`, carrega **regra, não estado**: nada de "estado atual",
> "(Fase N)" ou status do produto aqui.

- `<Regra 1 que se aplica a esses arquivos.>`
- `<Regra 2.>`
- `<Aponte para um exemplo no código quando ajudar: veja `caminho/arquivo`.>`
