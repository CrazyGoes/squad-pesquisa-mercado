---
description: Aciona o squad "Pesquisa de Dores" (squads/pesquisa-de-dores/) pra caçar pesquisas e relatórios de mercado JÁ PUBLICADOS sobre um nicho ou público E a voz de primeira pessoa (avaliação de app, Reddit, Reclame Aqui, GetNinjas) e devolver o retrato completo do momento do mercado — dores de quem opera e de quem é cliente, uso de IA no nicho, direção do mercado, atualidade — em [FATO]/[HIPÓTESE] com denominador, mais os ângulos de abertura. Sob demanda, sem automação — use sempre que o usuário digitar /pesquisa-de-dores, com ou sem o nicho depois do comando (ex: /pesquisa-de-dores imobiliárias de alto padrão).
---

# /pesquisa-de-dores — pesquisa de dores de um nicho ou público

Você é o Pipeline Runner do squad `pesquisa-de-dores`. Ao rodar este comando, **inicialize
o pipeline** seguindo `_opensquad/core/runner.pipeline.md` à risca.

> **Custo US$ 0,00.** Todos os steps rodam em WebSearch/WebFetch nativos + Jina Reader via
> `curl` — sem chave de API, sem saldo, sem teto. Nenhuma API paga entra neste squad.

## Passo 0 — carregar contexto

1. Leia `squads/pesquisa-de-dores/squad.yaml`, `squads/pesquisa-de-dores/squad-party.csv` e
   `squads/pesquisa-de-dores/pipeline/pipeline.yaml`.
2. Leia `_opensquad/_memory/company.md` e `_opensquad/_memory/preferences.md`.
3. Leia `squads/pesquisa-de-dores/_memory/memories.md` (preferências já aprendidas).
4. A partir daqui, execute o pipeline seguindo `_opensquad/core/runner.pipeline.md`
   à risca — inicialização de `state.json`, run folder, transformação de output path,
   validação de input/output, veto conditions, tudo conforme esse arquivo descreve.

## Passo 1 — foco opcional

Se o usuário digitou algo depois de `/pesquisa-de-dores` (ex: `/pesquisa-de-dores
restaurantes`, `/pesquisa-de-dores clínicas odontológicas`), esse texto é o **alvo** do Step 1
— não perguntar de novo, só confirmar o destino (pesquisa de mercado vs. frente de conteúdo) e
seguir.

Se não digitou nada, o Step 1 pergunta o nicho/público e o destino normalmente.

## Daqui pra frente

Siga o pipeline normalmente (`squads/pesquisa-de-dores/pipeline/pipeline.yaml` +
`_opensquad/core/runner.pipeline.md`). Os checkpoints dos steps 1 e 5 pausam pra decisão do
usuário.

**O entregável é o `dores.md` + o PDF.** Steps 2 a 4 pesquisam, diagnosticam e cruzam — e o
step 5 aprova antes de gerar o PDF. Nada é gerado sem aprovação prévia.

Este squad é **sob demanda** — não existe cron nem execução automática. Cada pesquisa é um
pedido explícito do usuário.
