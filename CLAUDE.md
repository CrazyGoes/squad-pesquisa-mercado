# CLAUDE.md — squad-pesquisa-mercado

Este é o OpenSquad: um sistema de squads de agentes que rodam pipelines passo a passo.
Cada squad tem sua própria pasta autossuficiente em `squads/<nome>/`.

## O que tem aqui

- **`squads/pesquisa-de-dores/`** — o squad de pesquisa de dores de mercado. Dado um nicho ou
  público, ele caça pesquisas e relatórios JÁ PUBLICADOS e a voz de primeira pessoa
  (avaliação de app, Reddit, Reclame Aqui, GetNinjas) e devolve o retrato completo do momento
  do mercado: as dores de quem opera e de quem é cliente, como o nicho usa IA, para onde o
  mercado vai e o que está acontecendo agora — em `[FATO]`/`[HIPÓTESE]` com denominador, mais
  os ângulos de abertura. Ao final, aprovado o `dores.md`, gera um PDF com todos os dados.
- **`_opensquad/`** — o motor: `core/runner.pipeline.md` (o executor), `core/skills.engine.md`
  (skills), `core/architect.agent.yaml` e `core/prompts/` (criação de squads novos),
  `core/best-practices/` (catálogo), `_memory/` (contexto da empresa e preferências).
- **`scripts/gerar-pdf.js`** — gera o PDF de entrega a partir de um markdown (capa + corpo +
  tabelas), usando `marked` + Playwright.

## Como rodar

1. **Instale as dependências**: `npm install` na raiz (para o gerador de PDF).
2. **Configure `_opensquad/_memory/company.md` e `preferences.md`** — o contexto de quem vai
   usar o squad (empresa, tom de voz, provas reais disponíveis).
3. **Dispare o squad**: digite `/pesquisa-de-dores` (ou `pesquisa de dores`) seguido do nicho,
   ex.: `/pesquisa-de-dores imobiliárias`. O pipeline começa pelo checkpoint do Step 1, que
   fixa o alvo e o destino (`pesquisas/<tema>/dores.md` ou `conteudo/<tema>/dores.md`).

O motor é agnóstico de IDE. Qualquer ambiente que execute comandos e leia/escreva arquivos
pode rodar o runner. Para criar um squad novo, use o fluxo discovery → design → build do
Arquiteto (`_opensquad/core/architect.agent.yaml` + `core/prompts/`).

## Regras do squad de pesquisa (valem pra todo conteúdo gerado aqui)

- **`[FATO]` só com fonte identificada, link, amostra e ano.** Falta um, é `[frágil]` — nunca
  `[FATO]`. Voz de primeira pessoa sobe a `[FATO]` só com link e data.
- **Sempre o denominador.** "6 de 9 players" é dado; "a maioria" é conversa.
- **Nunca estimar quanto alguém perde com estatística de internet.** Só o dono do negócio dá
  esse número, na conversa.
- **Nunca afirmar case ou resultado que não exista.** Sem projeto entregue, não existe case.
- **Nunca prometer resultado que dependa de quem vai ouvir a abordagem.**
- **Nunca escrever que algo "converte"** — só convergência, com denominador e múltiplas fontes.
- **Custo zero no padrão.** WebSearch, WebFetch e Jina Reader via `curl` são grátis. Qualquer
  fonte que exija API paga é decisão do usuário, nunca automática.

## Como criar um squad novo

Use o fluxo do Arquiteto:

1. **Discovery** (`core/prompts/discovery.prompt.md`) — entende o que o squad deve fazer.
2. **Investigation** (opcional, `core/prompts/sherlock-*.md`) — analisa perfis de referência.
3. **Design** (`core/prompts/design.prompt.md`) — desenha agentes, pipeline e skills.
4. **Build** (`core/prompts/build.prompt.md`) — gera e valida todos os arquivos do squad.

O Arquiteto está definido em `_opensquad/core/architect.agent.yaml`. Os formatos padrão de
saída (posts, threads, etc.) ficam em `_opensquad/core/best-practices/`.
