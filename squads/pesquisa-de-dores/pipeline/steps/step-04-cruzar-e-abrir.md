---
execution: subagent
agent: vera-vitrine
inputFile: "<destino>/dores.md"
outputFile: "<destino>/dores.md"
model_tier: powerful
---

# Step 4: Cruzar e Abrir

A Vera fecha o documento: lista as ofertas possíveis, recomenda ordem de entrada **calibrada
pela adoção de IA da seção 2**, escreve os ângulos de abertura testados pelos 8 segundos, e
termina em o que o estudo não responde, o que ficou de fora, riscos e a pergunta que decide.

Custo: **US$ 0,00**. Só cruza o que Rita e Diego trouxeram.

## Context Loading

- `<destino>/dores.md` — retrato (Rita) e diagnóstico (Diego) completos, com destaque pra
  seção "2. IA no nicho"
- `pipeline/data/metodo-de-pesquisa.md` — Passo 4
- `pipeline/data/anti-patterns.md` — todos, com destaque pros itens 6, 8, 12, 17, 18, 19, 20
- `CLAUDE.md` da raiz — ordem estratégia → processo → ferramenta

## Instructions

### Process

1. **Ler a seção "2. IA no nicho" primeiro.** Ela decide o tom da abertura:
   - Nicho **já usa ferramenta mas não tem processo** → a dor é a lacuna; abertura aponta a
     distância entre o que adotou e o que não virou operação.
   - Nicho **não usa nada de forma objetiva** → abertura por medir e responder lead, nunca por
     automação.
2. **Listar as ofertas possíveis** que o diagnóstico sugere. Pra cada uma: força, fraqueza, se
   bate no ego de quem vai ouvir.
3. **Recomendar UMA ordem de entrada** — nunca ferramenta primeiro. Justificar com os fatos.
4. **Escrever os ângulos de abertura**, ranqueados por reconhecimento imediato. Todos em
   formato de pergunta.
5. **Escrever "o que este estudo não responde"** — a lacuna honesta.
6. **Escrever "o que ficou de fora (e quanto custaria)"** — tabela de lacunas (rede social
   fechada, API paga, matéria manual) com o custo de fechar cada uma.
7. **Escrever os riscos** do nicho/público.
8. **Fechar com "a pergunta que decide".**
9. **Revisar o texto final** antes de fechar a versão final — cortar travessão em excesso,
   vocabulário de IA, paralelismo forçado e final genérico animador.
10. **Fechar `<destino>/fontes.md`** com a tabela de custo.

## Output Format

Ver `pipeline/data/output-examples.md`. Preenche as seções finais de `<destino>/dores.md` e
fecha `<destino>/fontes.md`. Deixa anotado no output o comando do PDF do Step 5.

## Veto Conditions

Reject and redo if ANY of these are true:

1. A oferta recomendada de abertura é ferramenta sem estratégia/processo antes.
2. A abertura não foi calibrada pela adoção de IA da seção 2 (anti-pattern #19) — em nicho que
   não usa nada, abriu por automação.
3. Algum ângulo de abertura é afirmação em vez de pergunta.
4. Falta a seção "o que este estudo não responde".
5. Falta a seção "o que ficou de fora (e quanto custaria)".
6. Falta a seção de riscos.
7. O documento termina em resumo animador em vez de "a pergunta que decide".
8. Case que não existe foi citado, ou resultado foi prometido dependendo de quem vai ouvir.
9. Foi estimado quanto alguém perde.
10. O texto não passou pela revisão final de cadência de IA.

## Quality Criteria

- [ ] Ofertas com força, fraqueza e risco de ego
- [ ] Ordem de entrada na lógica estratégia → processo → ferramenta E calibrada pela adoção de IA
- [ ] Ângulos de abertura só em pergunta, ranqueados
- [ ] "O que este estudo não responde" presente
- [ ] "O que ficou de fora (e quanto custaria)" presente
- [ ] Seção de riscos presente
- [ ] Fecha em "a pergunta que decide"
- [ ] Zero case inventado; zero promessa dependente; zero estimativa de perda
- [ ] Texto revisado pra remover cadência de IA
- [ ] Custo: US$ 0,00
