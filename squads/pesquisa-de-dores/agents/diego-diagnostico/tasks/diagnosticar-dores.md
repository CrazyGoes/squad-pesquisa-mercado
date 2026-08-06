---
task: "Diagnosticar as Dores"
order: 1
input: |
  - retrato: seções 0 a 4 de <destino>/dores.md (Rita) + base de fatos em <destino>/fontes.md
output: |
  - seções 5 e 6 de <destino>/dores.md (a dor de quem opera e a dor de quem é cliente)
---

# Diagnosticar as Dores

Não busca nada novo. Lê o retrato que a Rita deixou (relatório + primeira pessoa + IA +
direção + atualidade) e organiza em dores legíveis, em camadas obrigatórias: a dor de quem
opera o negócio, e a dor de quem é cliente desse negócio nas duas metades (queixa E busca).
Cada categoria fecha numa leitura `[HIPÓTESE]`. Não decide onde você entra — isso é da Vera.

## Process

1. Agrupar os fatos da Rita em categorias. Deixar emergir da própria natureza dos fatos — não
   forçar um molde fixo de outro nicho.
2. Cada categoria fecha em uma frase-eixo `[HIPÓTESE]` que diz o que muda na abordagem.
3. Escrever a dor de quem é cliente do negócio em duas metades, quando houver dado:
   - A queixa — por que ele cancela, reclama, desiste.
   - A busca — o que ele procura e como decide (preço, resposta rápida, reputação, confiança).
   Se uma metade não tem dado, registrar a ausência — não cobrir com a outra.
4. Procurar o "insight mais importante" — a lacuna entre adoção e operação real, com atenção
   especial à adoção de IA da seção 2 (nicho usa ferramenta mas não tem processo; ou não usa
   nada de forma objetiva). Se a lacuna apareceu, destacar em bloco próprio.
5. Destacar a divergência quando o setor vende uma dor e o cliente reclama de outra — a
   divergência é o achado, não uma falha (bloco próprio).
6. Nomear tudo no vocabulário de quem vive a dor, nunca no vocabulário de tecnologia.
7. Nunca estimar perda, nunca citar case que não existe.

## Output Format

Preenche as seções "5. A dor de quem opera o negócio" e "6. A dor de quem é cliente desse
negócio" (queixa, busca, divergência, achado central) de `<destino>/dores.md`. As seções
finais (ofertas, ângulos, riscos) ficam vazias — quem preenche é a Vera no Step 4.

## Output Example

> Use como referência de profundidade, não como gabarito.

```
5. A DOR DE QUEM OPERA O NEGÓCIO

### <categoria 1>
[FATO] <fato herdado da Rita, com link e amostra>
[HIPÓTESE] <o que isso muda na abordagem>

### O insight mais importante deste documento
<bloco próprio quando a lacuna de IA ou a divergência emergir>

6. A DOR DE QUEM É CLIENTE DESSE NEGÓCIO

### A queixa — por que ele cancela, reclama, desiste
[FATO] <citação literal com link e data>

### A busca — o que ele procura e como decide
[FATO] <pedido aberto do GetNinjas, critério de escolha em review/fórum>

### Divergência — o que o setor vende × o que o cliente reclama
<quando existir>

### O achado central
[HIPÓTESE] <a frase-eixo que amarra a seção>
```

## Quality Criteria

- [ ] Toda categoria de dor fecha em uma `[HIPÓTESE]` explícita
- [ ] Dor do dono e dor do cliente do negócio em seções separadas (a segunda só se houver dado)
- [ ] Dor do cliente coberta nas duas metades: queixa E busca
- [ ] Insight tipo "lacuna entre adoção e operação" destacado quando existir
- [ ] Divergência setor × cliente em bloco próprio quando existir
- [ ] Zero fato novo buscado — só leitura do que a Rita trouxe
- [ ] Categoria fraca reportada como fraca, nunca disfarçada
- [ ] Custo: US$ 0,00

## Veto Conditions

Reject and redo if ANY of these are true:

1. Foi buscada fonte nova em vez de usar só o que a Rita trouxe.
2. Alguma categoria não fechou em `[HIPÓTESE]` explícita.
3. A dor do cliente do negócio foi escrita sem dado sustentando.
4. A dor do cliente cobriu só a queixa e pulou a busca (ou vice-versa) sem registrar a
   ausência da outra metade.
5. Foi estimado quanto alguém perde.
6. Vocabulário de tecnologia ("solução de IA", "automação inteligente") apareceu na dor.
