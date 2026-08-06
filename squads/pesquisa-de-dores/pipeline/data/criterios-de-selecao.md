# Critérios de seleção e guarda de custo

## Fonte válida — quando um número sobe a `[FATO]`

Sobe a `[FATO]` quando a fonte diz, na própria página: **quem respondeu** (tamanho de amostra),
**quando** (ano/período) e **quem publicou** (instituto, associação, plataforma com nome).

| Sinal | Vale como |
|---|---|
| Instituto/associação de classe com metodologia visível (ex.: RD Station, Sebrae, CRECI, um survey da própria categoria) | `[FATO]` — é a fonte mais forte disponível |
| Consultoria grande com relatório nomeado (Deloitte, Bain, McKinsey) | `[FATO]`, mas marcar se é dado internacional — contorno, não retrato do Brasil |
| Agregador de benchmark com metodologia (Focus Digital, Forge, Databox) | `[FATO]` — mas checar se ele mesmo cita a fonte primária; se só agrega sem dizer de onde tirou, é `[frágil]` |
| Blog comercial de empresa que vende o que está sugerindo (ex.: ferramenta de automação citando "40-60% do tempo é administrativo") | `[frágil]` — nunca sobe a fato. Vira pergunta aberta pro dono, nunca dado que entra em proposta |
| Número sem link, sem ano, ou "estudos mostram que" | não entra. Nem como hipótese |
| Cascata de citação (site B cita o número do site A, que vende algo) | rastrear até a origem antes de aceitar |

## Voz de primeira pessoa — quando uma citação sobe a `[FATO]`

A voz de primeira pessoa é `[FATO]` quando tem **link e data**, e o denominador quando é
número. É citação literal, não estatística — e o link + data é o que a torna verificável.

| Fonte | Vale como | Guarda |
|---|---|---|
| Avaliação de app (App Store / Google Play) | `[FATO]` — citação literal com link, nota e data. Denominador quando contar ("9 de 14 avaliações falam de X") | 1 avaliação é 1 voz, nunca "o mercado reclama"; amostra pequena se reporta como pequena |
| Comentário de Reddit / fórum | `[FATO]` — citação literal com link e data. Válido como evidência de que a dor existe em primeira pessoa | 1–2 comentários = pista; a partir de ~5 no mesmo eixo com denominador, vira "achado". Nunca tratar como estatística |
| Reclame Aqui | `[FATO]` — mesma lógica, com o resumo do buscador quando o fetch der 403; registrar a limitação | quase sempre volume baixo no fetch direto |
| Google Reviews | `[FATO]` — citação com link | igual avaliação de app |
| GetNinjas / marketplace de serviço | `[FATO]` — o pedido aberto É o que o cliente procura agora; denominador: nº de pedidos, preço médio | registrar data da consulta — pedido expira |
| Anúncio de vaga | `[FATO]` — a exigência publicada é prova de adoção/gargalo, com link | registrar a data do anúncio |
| **Depoimento/conversa de grupo fechado** (WhatsApp, Instagram privado) | não sobe a `[FATO]` — sem link público, não é verificável | vira anotação pra descoberta, nunca dado do dores.md |

**Regra de ouro da camada:** a voz de primeira pessoa complementa o relatório, não o
substitui, e o relatório não substitui a voz. As duas camadas entram — ver anti-pattern #15.
Se a voz de primeira pessoa deu pouco, dizer que deu pouco (é dado), nunca calar.

## Fonte nacional primeiro

A base brasileira estruturada é sempre a espinha do dores.md — dado internacional é contorno
pra dar direção, nunca retrato do Brasil. Se só existir fonte internacional, dizer isso na
cara: "os dados aqui são majoritariamente internacionais; tratar como direção, não como
retrato do Brasil".

## Quando o WebFetch nativo travar num PDF ou página pesada

Antes de desistir da fonte, tentar o Jina Reader (leitor público, gratuito, sem login):

```
curl -s "https://r.jina.ai/<URL-completa-da-fonte>"
```

Devolve a página em markdown limpo — funciona bem em relatório publicado como PDF-viewer
embutido ou página com bastante JavaScript que o WebFetch não renderiza. Só um `curl`, sem
instalar nada. Se mesmo assim não vier nada, marcar a fonte como não acessível e seguir — não
insistir num loop de retry.

## Quantidade

- **Duas camadas, sempre:** mínimo 1 relatório publicado com amostra (nacional se existir) **e**
  mínimo 1 fonte de voz de primeira pessoa. Achou só uma camada? Reportar — "só achei
  relatório, nenhuma voz de primeira pessoa" ou "só voz solta, nenhum relatório com
  metodologia" — em vez de vestir uma camada como se fosse retrato completo.
- **Mínimo 2 fontes primárias com amostra** no total, sendo pelo menos 1 nacional se existir
  alguma disponível pro nicho/público.
- Cada categoria de dor (Passo 3 do método) precisa de pelo menos 1 `[FATO]` com link antes de
  virar seção. Sem isso, ela não entra — melhor um dores.md mais curto que um inflado.
- **IA no nicho** é seção obrigatória mesmo sem survey: entra com a evidência observável (ver
  método, Passo 2c). "Sem dado publicado sobre IA" é uma linha da seção, não motivo pra não ter
  a seção.

## Guarda de custo

Este squad roda inteiro em WebSearch + WebFetch (+ Jina Reader via `curl`, que também é
gratuito). **Nenhum agente deste squad chama API paga.** Se algum passo futuro precisar de
Apify ou outra API paga (ex.: pra minerar reclamação em rede social fechada), isso é decisão
do usuário, feita fora deste squad — nunca automática.

> **Regra geral:** nunca chamar API paga em loop sem checar saldo antes. Um volume alto de
> chamadas a um ator pago pode estourar um teto mensal em uma tarde.
