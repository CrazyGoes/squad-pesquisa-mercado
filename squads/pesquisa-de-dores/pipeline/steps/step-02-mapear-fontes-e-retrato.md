---
execution: subagent
agent: rita-retrato
inputFile: squads/pesquisa-de-dores/output/alvo.md
outputFile: "<destino>/dores.md"
model_tier: powerful
---

# Step 2: Mapear Fontes e Retrato

Com o alvo fixado no Step 1, a Rita constrói a base de fatos em **duas camadas** — nunca
concorrente ou landing page:

1. **Relatório publicado** (panorama setorial, pesquisa de associação/instituto, benchmark de
   SaaS do setor) — o retrato estatístico.
2. **Voz de primeira pessoa** (avaliação de app, Reclame Aqui, Reddit, fóruns, Google
   Reviews, GetNinjas, anúncio de vaga) — a dor que o relatório não publica.

Ela também responde com dado a **IA no nicho**, **direção do mercado** e **atualidade** —
buscas de propósito, não achados de sorte. Não interpreta (é do Diego, Step 3) e não decide
onde você entra (é da Vera, Step 4).

Custo: **US$ 0,00**. WebSearch, WebFetch e Jina Reader (`curl https://r.jina.ai/<URL>`) são
grátis. Este step nunca chama API paga.

## Context Loading

- `squads/pesquisa-de-dores/output/alvo.md` — alvo e destino fixados
- Se o usuário trouxe uma fonte pronta (PDF, link), ela é o ponto de partida — extrair dela
  primeiro, depois buscar o que falta
- `pipeline/data/metodo-de-pesquisa.md` — Passos 2a (seeds de relatório), 2b (voz de primeira
  pessoa, seeds), 2c (IA, direção, atualidade)
- `pipeline/data/criterios-de-selecao.md` — quando um número sobe a `[FATO]`, quando uma
  citação de primeira pessoa sobe, Jina Reader como reserva

## Instructions

### Process

1. **Se já existe fonte trazida pelo usuário**, ler por completo antes de buscar mais nada —
   ela é a base, não descartar.
2. **Buscar fonte nacional primeiro** com os seeds do método (panorama de mercado, pesquisa
   setorial, associação de classe, benchmark). Internacional só como contorno, se faltar
   brasileiro.
3. **Rodar a voz de primeira pessoa** (Passo 2b): avaliações de app, Reddit/fóruns via Jina
   Reader, Reclame Aqui, Google Reviews, GetNinjas, anúncio de vaga. Duas camadas, sempre —
   só relatório é ler slide.
4. **Buscar de propósito IA no nicho, direção e atualidade** (Passo 2c): survey quando
   existir, evidência observável quando não existir (bot no site/WhatsApp dos players, vaga de
   "operador de CRM", o que os grandes anunciam). O que o nicho NÃO tem também é dado.
5. **Pra cada fonte candidata, checar antes de usar:** tem amostra? tem ano? diz quem
   publicou? Falta algum, é `[frágil]` — registrar em `fontes.md` na tabela de descartados, com
   o motivo. Citação de primeira pessoa precisa de link e data pra subir a `[FATO]`.
6. **Rastrear cascata de citação** — se o número mais repetido não tem fonte primária, seguir
   até achar quem inventou, e registrar isso como achado.
7. **Se o WebFetch travar** numa fonte (PDF em viewer, SPA pesada), tentar
   `curl -s "https://r.jina.ai/<URL>"` antes de desistir.
8. **Extrair todo número relevante**, com `[FATO]`, link, amostra e ano — sem interpretar ainda.
9. **Escrever as seções "0. A amostra", "1. O retrato do mercado", "2. IA no nicho",
   "3. Direção do mercado" e "4. Atualidade"** de `<destino>/dores.md`.
10. **Registrar toda query e todo link** em `<destino>/fontes.md`, incluindo a tabela de voz
    de primeira pessoa.

## Output Format

Ver `pipeline/data/output-examples.md`. Escreve as seções 0 a 4 de `<destino>/dores.md` e a
base de `<destino>/fontes.md` (primárias, primeira pessoa, queries, descartados). As seções
seguintes ficam vazias — quem preenche é o Diego no Step 3 e a Vera no Step 4.

## Veto Conditions

Reject and redo if ANY of these are true:

1. Um `[FATO]` foi escrito sem link, sem amostra ou sem ano.
2. Uma citação de primeira pessoa foi escrita sem link ou sem data.
3. Um número frágil (blog comercial sem metodologia) subiu a `[FATO]`.
4. Dado internacional foi tratado como retrato do Brasil sem identificar como contorno.
5. Cascata de citação não foi rastreada quando existia.
6. Entregou só relatório, sem nenhuma voz de primeira pessoa (anti-pattern #15).
7. A seção "IA no nicho" ficou sem dado e sem evidência observável (anti-pattern #16).
8. Alguma query não foi documentada em `fontes.md`.
9. Alguma chamada a API paga foi feita.
10. A Rita interpretou o que os fatos significam pra abordagem — isso não é dela.

## Quality Criteria

- [ ] Toda fonte primária tem link, amostra e ano
- [ ] Toda citação de primeira pessoa tem link e data
- [ ] As duas camadas (relatório + primeira pessoa) presentes
- [ ] IA no nicho com dado ou evidência observável (ou a ausência, dita na cara)
- [ ] Direção e atualidade buscadas e preenchidas
- [ ] Número frágil descartado com motivo registrado
- [ ] Dado internacional identificado como contorno
- [ ] Toda query documentada
- [ ] Amostra fraca reportada explicitamente
- [ ] Custo: US$ 0,00
