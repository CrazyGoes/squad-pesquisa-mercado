# Formato de saída

O squad escreve em `<destino>/dores.md`, onde `<destino>` é `pesquisas/<tema>` (pesquisa de
mercado) ou `conteudo/<tema>` (frente de conteúdo) — decidido no Step 1. Um arquivo só: o
dores.md é o relatório completo. Ao final, aprovado o dores.md, gera-se o **PDF**
(`scripts/gerar-pdf.js`) com todos os dados — ver seção "Gerar o PDF" abaixo.

Rodapé obrigatório em todo arquivo:

```
> Pesquisado em <data>. Fontes em fontes.md. [FATO] = dado com fonte identificada, link e
> denominador. [HIPÓTESE] = leitura em cima do fato, não testada com nenhum dono real do
> nicho/público. Nenhum número aqui vai pra proposta de cliente como prova — o número que entra
> na proposta é o que o próprio dono dá na descoberta.
```

---

## dores.md

````markdown
# Dores — <nicho ou público>
Pesquisado em <data> · Destino: pesquisa de mercado / frente de conteúdo · Custo: US$ 0,00

> COMO LER: [FATO] é dado publicado com fonte identificada, link e amostra (ou citação de
> primeira pessoa com link e data). [HIPÓTESE] é leitura minha em cima dos dados, ainda não
> testada com nenhum dono real do nicho/público. Nenhum número deste documento vai pra proposta
> de cliente como prova.

## 0. A amostra, antes de qualquer conclusão

O que deu e o que não deu, em tabela. Viés declarado na cara, nunca escondido.

| Fonte | Resultado |
|---|---|
| Relatório publicado | <quais entraram, com amostra> |
| App Store / Google Play | <n> avaliações em primeira pessoa |
| Reddit / fóruns | <n> comentários, período |
| Reclame Aqui | <funcionou / 403 — resumo do buscador> |
| GetNinjas | <n> pedidos abertos, <preço médio> |
| Instagram / outros | <quanto deu — costuma dar pouco> |

**O viés desta amostra, dito na cara:** <o que esta amostra enxerga bem e o que enxerga mal —
ex.: "avaliação de app fala de software, então enxerga dor de ferramenta e enxerga mal dor de
mercado. Não tratar a ausência como prova de que não existe.">

## 1. O retrato do mercado

[FATO] <contexto/tamanho/tendência do setor, com link e amostra>

## 2. IA no nicho

[FATO] <estado de adoção: survey quando existir; senão evidência observável — bot no site/
WhatsApp dos players, vaga de "operador de CRM", o que os grandes anunciam sobre IA>
[FATO] <a lacuna entre adoção e operação, quando existir — ex.: "76% usa IA, mas só 16% usa
chatbot e 60% não tem SLA">
[FATO] <o que o nicho ainda NÃO tem — "nenhum player usa chatbot" é dado>

## 3. Direção do mercado (para onde vai)

[FATO]/[HIPÓTESE] <modelo de cobrança emergindo, migração de comportamento de consumo,
concentração em grandes, regulação a caminho, o que muda na operação em 12–24 meses>

## 4. Atualidade (o que está acontecendo agora, últimos ~6 meses)

[FATO] <notícia, regulação, crise ou pico setorial, movimento recente dos grandes, com link e
data>

## 5. A dor de quem opera o negócio

<uma seção por categoria que emergir dos fatos — não é lista fixa. Cada seção fecha com>
[HIPÓTESE] <o que isso muda na abordagem>

### O insight mais importante deste documento
<se emergir um — nem sempre emerge. Candidatos clássicos: a lacuna de IA (ex.: "76% usa IA mas
só 16% usa chatbot") ou a divergência setor × cliente. Vale destacar em bloco próprio, porque é
o gancho mais forte do documento.>

## 6. A dor de quem é cliente desse negócio

### A queixa — por que ele cancela, reclama, desiste
[FATO] <citação literal com link e data, denominador quando número>

### A busca — o que ele procura e como decide
[FATO] <pedido aberto do GetNinjas, critério de escolha em review/fórum, o que pesa: preço,
resposta rápida, reputação, confiança>

### Divergência — o que o setor vende × o que o cliente reclama
<quando existir. Ex.: "o setor vende 'respondemos rápido', o cliente reclama de 'não param de
me ligar'" — a divergência é o achado, não uma falha.>

### O achado central
[HIPÓTESE] <a frase-eixo que amarra a seção — ex.: "ele não sai porque o trabalho é ruim, sai
porque não consegue enxergar se é bom">

## Onde você entra

### Ofertas possíveis
**Oferta A — <nome>**
Força: <...> · Fraqueza: <...> · Bate no ego? sim/não

**Oferta B — <nome>**
Força: <...> · Fraqueza: <...> · Bate no ego? sim/não

### Recomendação de ordem de entrada
<qual oferta abre, qual vem de brinde, qual fica pra depois de confiança — e por quê,
amarrado nos fatos acima E calibrado pela adoção de IA da seção 2: nicho que não usa nada abre
por medir/resposta; nicho que já usa ferramenta mas não tem processo abre pela lacuna.>

## Ângulos de abertura — teste dos 8 segundos

Do mais reconhecível ao mais arriscado. Todos em formato de pergunta, nunca afirmação.

1. **<nome do ângulo>** — "<pergunta exata>" — <por que funciona, com fato que sustenta>
2. ...

## O que este estudo não responde

- <lacuna 1 — geralmente "quantas horas de verdade", "quanto vale um cliente retido", "a voz
  real do dono" (survey não é conversa)>
- <lacuna 2>

## O que ficou de fora (e quanto custaria)

| Lacuna | Fonte que fecharia | Custo |
|---|---|---|
| <rede social fechada / API paga / matéria manual> | <como> | <US$ 0,00 / R$ X / decisão sua> |

<O estudo honesto diz o que não cobriu e quanto custaria fechar.>

## Riscos deste nicho/público

- <ceticismo de quem já ouve pitch, risco de parecer "cópia da competência dele", ciclo de
  venda, sobreposição de mercado — o que fizer sentido pro caso>

## A pergunta que decide

<a única coisa que nenhum dado respondeu, e que só 3 a 5 conversas reais resolvem>

## Fontes

Ver `fontes.md` — toda query, todo link, e a tabela de custo.
````

## fontes.md

````markdown
# Fontes — <nicho ou público>

## Fontes primárias (com amostra)
| Fonte | Publicado por | Amostra | Ano | Link |
|---|---|---|---|---|

## Voz de primeira pessoa
| Fonte | O que diz | Data | Link |
|---|---|---|---|

## Queries rodadas
| # | Query | Agente | Resultado |
|---|---|---|---|

## Números descartados por fragilidade
| Número | Onde apareceu | Por que foi descartado |
|---|---|---|

## Custo
| Fonte | Chamadas | Custo |
|---|---|---|
| WebSearch | <n> | US$ 0,00 |
| WebFetch | <n> | US$ 0,00 |
| Jina Reader (curl) | <n> | US$ 0,00 |
| **Total** | | **US$ 0,00** |
````

---

## Gerar o PDF

Aprovado o `dores.md` (Step 5), o entregável final é o PDF com todos os dados coletados. O
script existe no repo (`scripts/gerar-pdf.js`) e gera a capa, o texto renderizado e a tabela de
fontes:

```
node scripts/gerar-pdf.js "<destino>/dores.md" "<título>" "<subtítulo>" "<data por extenso>" "<rótulo do rodapé>"
```

- O script lê o markdown, monta o HTML, renderiza com Playwright e salva `<mesmo-caminho>.pdf`.
- Depende de `node_modules` (marked + playwright) — rodar `npm install` na raiz do projeto.
- Rodar **depois** da aprovação, nunca antes — PDF de dores não aprovado não existe.
