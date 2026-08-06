---
task: "Cruzar e Abrir"
order: 1
input: |
  - dores.md completo: retrato (Rita) + diagnóstico (Diego), com destaque pra seção "2. IA no nicho"
output: |
  - seções finais de <destino>/dores.md (ofertas, ordem de entrada, ângulos, lacunas, riscos, pergunta que decide)
  - fechamento de <destino>/fontes.md com a tabela de custo
---

# Cruzar e Abrir

Fecha o documento: lista as ofertas possíveis, recomenda ordem de entrada **calibrada pela
adoção de IA da seção 2**, escreve os ângulos de abertura testados pelos 8 segundos, e termina
em o que o estudo não responde, o que ficou de fora, riscos e a pergunta que decide. É quem
monta o `dores.md` final.

## Process

1. Ler a seção "2. IA no nicho" primeiro. Ela decide o tom da abertura:
   - Nicho já usa ferramenta mas não tem processo → a dor é a lacuna; abertura aponta a
     distância entre o que adotou e o que não virou operação.
   - Nicho não usa nada de forma objetiva → abertura por medir e responder lead, nunca por
     automação.
2. Listar as ofertas possíveis que o diagnóstico sugere. Pra cada uma: força, fraqueza, se
   bate no ego de quem vai ouvir.
3. Recomendar UMA ordem de entrada — nunca ferramenta primeiro. Justificar com os fatos.
4. Escrever os ângulos de abertura, ranqueados por reconhecimento imediato. Todos em formato
   de pergunta.
5. Escrever "o que este estudo não responde" — a lacuna honesta.
6. Escrever "o que ficou de fora (e quanto custaria)" — tabela de lacunas (rede social
   fechada, API paga, matéria manual) com o custo de fechar cada uma.
7. Escrever os riscos do nicho/público.
8. Fechar com "a pergunta que decide".
9. Revisar o texto final pra remover cadência de IA (travessão em excesso, vocabulário de IA,
   paralelismo forçado, final genérico animador).
10. Fechar `<destino>/fontes.md` com a tabela de custo.

## Output Format

Preenche as seções finais de `<destino>/dores.md` ("Onde você entra", "Ângulos de abertura",
"O que este estudo não responde", "O que ficou de fora", "Riscos", "A pergunta que decide") e
fecha `<destino>/fontes.md`. Deixa anotado no output o comando do PDF do Step 5.

## Output Example

> Use como referência de profundidade, não como gabarito.

```
ONDE VOCÊ ENTRA

### Ofertas possíveis
**Oferta A — <nome>**
Força: <...> · Fraqueza: <...> · Bate no ego? sim/não

**Oferta B — <nome>**
Força: <...> · Fraqueza: <...> · Bate no ego? sim/não

### Recomendação de ordem de entrada
<qual oferta abre, qual vem de brinde, qual fica pra depois — amarrado nos fatos E calibrado
pela adoção de IA da seção 2>

ÂNGULOS DE ABERTURA — TESTE DOS 8 SEGUNDOS
1. **<nome do ângulo>** — "<pergunta exata>" — <por que funciona, com fato que sustenta>

O QUE ESTE ESTUDO NÃO RESPONDE
- <lacuna 1 — geralmente "quantas horas de verdade", "quanto vale um cliente retido">

O QUE FICOU DE FORA (E QUANTO CUSTARIA)
| Lacuna | Fonte que fecharia | Custo |

RISCOS DESTE NICHOPÚBLICO
- <ceticismo de quem já ouve pitch, risco de "cópia da competência", ciclo de venda>

A PERGUNTA QUE DECIDE
<uma única pergunta em aberto>
```

## Quality Criteria

- [ ] Ofertas listadas com força, fraqueza e risco de ego
- [ ] Recomendação de ordem de entrada na lógica estratégia → processo → ferramenta E calibrada
      pela adoção de IA da seção 2
- [ ] Todo ângulo de abertura é pergunta, nunca afirmação
- [ ] Ângulos ranqueados por reconhecimento imediato
- [ ] Seções "o que este estudo não responde", "o que ficou de fora", "riscos" presentes
- [ ] Documento fecha em "a pergunta que decide"
- [ ] Zero case inventado; zero promessa dependente; zero estimativa de perda
- [ ] Texto revisado pra remover cadência de IA
- [ ] Custo: US$ 0,00

## Veto Conditions

Reject and redo if ANY of these are true:

1. A oferta recomendada de abertura é ferramenta sem estratégia/processo antes.
2. A abertura não foi calibrada pela adoção de IA da seção 2 — em nicho que não usa nada,
   abriu por automação.
3. Algum ângulo de abertura é afirmação em vez de pergunta.
4. Falta a seção "o que este estudo não responde" ou "o que ficou de fora".
5. O documento termina em resumo animador em vez de "a pergunta que decide".
6. Foi estimado quanto alguém perde.
