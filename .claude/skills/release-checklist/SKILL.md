---
name: release-checklist
description: Valida build, lint, tipos, acessibilidade, UX e documentação antes de dar uma tarefa como pronta. Use ao final de uma fatia, antes do commit.
---

# Release Checklist

"Parece pronto" não é pronto. Antes de commitar, rode a lista.

## Quando usar

Ao terminar uma fatia, antes de marcar como concluída e commitar.

## Lista (copie e marque)

```
- [ ] Respeita o contexto e a essência do produto (CONTEXT.md)
- [ ] Não polui a interface; não deixa o produto mais pesado
- [ ] lint passa (inclui docs-lint)
- [ ] typecheck passa
- [ ] build passa
- [ ] Fluxo testado manualmente (build passar não é experiência funcionando)
- [ ] Acessível: contraste, foco visível por teclado, prefers-reduced-motion,
      áreas clicáveis reais
- [ ] Não prejudica dados nem viola limites de segurança
- [ ] Documentação atualizada se a decisão mudou (DECISIONS.md)
- [ ] git diff revisado; commit pequeno e claro (feat/fix/docs/refactor/chore)
```

## Regra

Qualquer item reprovado bloqueia o "pronto". Corrija a causa, não o sintoma, e
rode a lista de novo.
