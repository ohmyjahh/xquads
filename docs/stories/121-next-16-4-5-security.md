# Story 121: Atualizar Next.js 16.4.3 para 16.4.5 (aviso de segurança que quebra o build)

**Status:** Done
**Epic:** Manutenção / segurança (Xquads)
**Criada em:** 2026-11-30

## Descrição
O Next 16.4.3 passou a ser marcado como vulnerável e aborta `npm run build` e `npm run dev` com `SecurityFatalError`.
Aprovado pelo usuário (via Iron) em 30/11/2026: subir para a versão corrigida mais próxima da mesma linha 16.4.

## Acceptance Criteria
- AC1: `next` e `eslint-config-next` fixados em 16.4.5 (16.4.4 ainda era bloqueada).
- AC2: `npm run build` termina com código 0 e lista `/testeoutropc`, `/leis`, `/gravacao`, `/stanford`.
- AC3: Nenhum arquivo de código alterado, só `package.json` e `package-lock.json`.

## Escopo
IN: `package.json`, `package-lock.json`. OUT: código das páginas, push e deploy (só commit local).

## Riscos
Regressão de comportamento entre patches (baixa); mitigado pelo build completo das 116 rotas.

## Definition of Done
- [x] Build passa
- [x] Commit local; push e deploy só com OK do usuário

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-11-30 | Isca (agente) | Criada e concluída. 16.4.4 testada e ainda bloqueada; 16.4.5 passa |
