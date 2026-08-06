---
task: "Mapear Fontes e Retrato"
order: 1
input: |
  - alvo: nicho ou público fixado no Step 1 (squads/pesquisa-de-dores/output/alvo.md)
  - destino: pasta decidida no Step 1
output: |
  - seções 0 a 4 de <destino>/dores.md (amostra, retrato, IA no nicho, direção, atualidade)
  - base de <destino>/fontes.md (primárias, primeira pessoa, queries, descartados)
---

# Mapear Fontes e Retrato

Constrói a base de fatos do nicho ou público em **duas camadas que nunca se misturam**:
relatório publicado (o retrato estatístico) e voz de primeira pessoa (a dor que o relatório
não publica). Além das duas camadas, responde com dado a **IA no nicho**, **direção do
mercado** e **atualidade**. Não interpreta o que os números significam — isso é do Diego.
Não decide onde você entra — isso é da Vera.

## Process

1. Se o usuário trouxe uma fonte pronta (PDF, link), ler por completo antes de buscar mais
   nada — ela é o ponto de partida.
2. Buscar fonte nacional primeiro (panorama de mercado, pesquisa setorial, associação de
   classe, benchmark). Internacional só como contorno, se faltar brasileiro.
3. Rodar a voz de primeira pessoa (Passo 2b do método): avaliações de app, Reddit/fóruns via
   Jina Reader, Reclame Aqui, Google Reviews, GetNinjas, anúncio de vaga. Duas camadas,
   sempre — só relatório é ler slide.
4. Buscar de propósito IA no nicho, direção e atualidade (Passo 2c): survey quando existir,
   evidência observável quando não existir (bot no site/WhatsApp dos players, vaga de
   "operador de CRM", o que os grandes anunciam). O que o nicho NÃO tem também é dado.
5. Pra cada fonte candidata, checar antes de usar: tem amostra? tem ano? diz quem publicou?
   Falta algum, é `[frágil]` — registrar em `fontes.md` na tabela de descartados, com o
   motivo. Citação de primeira pessoa precisa de link e data pra subir a `[FATO]`.
6. Rastrear cascata de citação — se o número mais repetido não tem fonte primária, seguir
   até achar quem inventou, e registrar isso como achado.
7. Se o WebFetch travar numa fonte (PDF em viewer, SPA pesada), tentar
   `curl -s "https://r.jina.ai/<URL>"` antes de desistir.
8. Extrair todo número relevante com `[FATO]`, link, amostra e ano — sem interpretar ainda.
9. Registrar toda query e todo link em `<destino>/fontes.md`, incluindo a tabela de voz de
   primeira pessoa.

## Output Format

Escreve as seções 0 a 4 de `<destino>/dores.md` ("0. A amostra", "1. O retrato do mercado",
"2. IA no nicho", "3. Direção do mercado", "4. Atualidade") e a base de `<destino>/fontes.md`
(primárias, primeira pessoa, queries, descartados). As seções seguintes ficam vazias — quem
preenche é o Diego (Step 3) e a Vera (Step 4).

## Output Example

> Use como referência de profundidade, não como gabarito.

```
=== RETRATO DO MERCADO ===
Alvo: <nicho/público> · Destino: <destino>/dores.md

0. A AMOSTRA
Relatório publicado: 2 (Sebrae 2025 n=659; Focus Digital 2025 n=349)
App Store / Google Play: 14 avaliações
Reddit / fóruns: 3 comentários, 2025-2026
Reclame Aqui: 403 — resumo do buscador usado, 2 queixas localizadas
GetNinjas: 18 pedidos abertos, preço médio R$ X
Viés: avaliação de app fala de software → enxerga dor de ferramenta e enxerga mal dor de
mercado. Ausência não é prova de que a dor não existe.

1. O RETRATO DO MERCADO
[FATO] <contexto do setor> (link, n=, ano)

2. IA NO NICHO
[FATO] <adoção de IA: survey ou evidência observável>
[FATO] <lacuna entre adoção e operação, quando existir>
[FATO] <o que o nicho NÃO tem>

3. DIREÇÃO DO MERCADO
[FATO]/[HIPÓTESE] <para onde vai>

4. ATUALIDADE
[FATO] <o que está acontecendo agora, com link e data>
```

## Quality Criteria

- [ ] Toda fonte primária tem link, amostra e ano
- [ ] Toda citação de primeira pessoa tem link e data
- [ ] As duas camadas (relatório + primeira pessoa) presentes e reportadas
- [ ] IA no nicho com dado ou evidência observável (ou a ausência, dita na cara)
- [ ] Direção e atualidade buscadas e preenchidas
- [ ] Todo número frágil descartado com motivo registrado, não escondido
- [ ] Toda query documentada em `fontes.md`
- [ ] Custo: US$ 0,00

## Veto Conditions

Reject and redo if ANY of these are true:

1. Um `[FATO]` foi escrito sem link, sem amostra ou sem ano.
2. Uma citação de primeira pessoa foi escrita sem link ou sem data.
3. Um número frágil (blog comercial sem metodologia) subiu a `[FATO]`.
4. Dado internacional foi tratado como retrato do Brasil sem identificar como contorno.
5. Entregou só relatório, sem nenhuma voz de primeira pessoa.
6. A seção "IA no nicho" ficou sem dado e sem evidência observável.
7. Alguma chamada a API paga foi feita.
