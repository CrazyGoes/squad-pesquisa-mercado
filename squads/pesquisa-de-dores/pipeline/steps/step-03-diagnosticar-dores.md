---
execution: subagent
agent: diego-diagnostico
inputFile: "<destino>/dores.md"
outputFile: "<destino>/dores.md"
model_tier: powerful
---

# Step 3: Diagnosticar as Dores

O Diego não busca nada novo. Lê o retrato que a Rita deixou (relatório + primeira pessoa + IA +
direção + atualidade) e organiza em dores legíveis, em camadas: a dor de quem opera o negócio,
e a dor de quem é cliente desse negócio nas duas metades (queixa E busca). Cada categoria fecha
numa leitura `[HIPÓTESE]`.

Custo: **US$ 0,00**. Este step não chama nada, só lê e escreve.

## Context Loading

- `<destino>/dores.md` — as seções 0 a 4 e a base de fatos que a Rita deixou
- `<destino>/fontes.md` — todos os fatos brutos e descartados
- `pipeline/data/metodo-de-pesquisa.md` — Passo 3
- `pipeline/data/anti-patterns.md` — itens 7 (vocabulário de tecnologia), 17 (queixa × busca),
  18 (divergência)

## Instructions

### Process

1. **Agrupar os fatos da Rita em categorias.** Deixar emergir da própria natureza dos fatos —
   não forçar um molde fixo de outro nicho.
2. **Cada categoria fecha em uma frase-eixo `[HIPÓTESE]`** que diz o que muda na abordagem.
3. **Escrever a dor de quem é cliente do negócio em duas metades**, quando houver dado:
   - **A queixa** — por que ele cancela, reclama, desiste.
   - **A busca** — o que ele procura e como decide (preço, resposta rápida, reputação,
     confiança). Se uma metade não tem dado, registrar a ausência — não cobrir com a outra.
4. **Procurar o "insight mais importante"** — a lacuna entre adoção e operação real, com
   atenção especial à **adoção de IA** da seção 2 (nicho usa ferramenta mas não tem processo;
   ou não usa nada de forma objetiva). Se a lacuna apareceu, destacar em bloco próprio.
5. **Destacar a divergência** quando o setor vende uma dor e o cliente reclama de outra — a
   divergência é o achado, não uma falha (bloco próprio).
6. **Nomear tudo no vocabulário de quem vive a dor**, nunca no vocabulário de tecnologia —
   ver `anti-patterns.md` item 7.
7. **Nunca estimar perda, nunca citar case que não existe.**

## Output Format

Ver `pipeline/data/output-examples.md`. Preenche as seções "5. A dor de quem opera o negócio"
e "6. A dor de quem é cliente desse negócio" (queixa, busca, divergência, achado central) de
`<destino>/dores.md`. As seções finais (ofertas, ângulos, riscos) ficam vazias — quem preenche
é a Vera no Step 4.

## Veto Conditions

Reject and redo if ANY of these are true:

1. Foi buscada fonte nova em vez de usar só o que a Rita trouxe.
2. Alguma categoria não fechou em `[HIPÓTESE]` explícita.
3. A dor do cliente do negócio foi escrita sem dado sustentando.
4. A dor do cliente cobriu só a queixa e pulou a busca (ou vice-versa) sem registrar a
   ausência da outra metade.
5. Foi estimado quanto alguém perde.
6. Case que não existe foi citado.
7. Vocabulário de tecnologia ("solução de IA", "automação inteligente") apareceu na dor.
8. Um insight do tipo "lacuna entre adoção e operação" (em especial a de IA) existia nos fatos
   e não foi destacado.
9. A divergência setor × cliente existia e foi tratada como inconsistência da pesquisa.

## Quality Criteria

- [ ] Toda categoria fecha em `[HIPÓTESE]` explícita
- [ ] Dor do dono e dor do cliente do negócio separadas
- [ ] Dor do cliente coberta em queixa E busca
- [ ] Lacuna de adoção (em especial IA) destacada quando existir
- [ ] Divergência setor × cliente em bloco próprio quando existir
- [ ] Zero fato novo buscado
- [ ] Zero case inventado, zero estimativa de perda
- [ ] Custo: US$ 0,00
