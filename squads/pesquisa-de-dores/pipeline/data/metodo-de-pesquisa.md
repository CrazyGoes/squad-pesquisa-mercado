# O método

Este squad não mapeia concorrente, site ou landing page — isso é cobertura de outro
squad/pipeline. Aqui a fonte é outra, e mais variada: **tudo que diz como o
mercado sente a dor**, em duas camadas:

1. **Pesquisa e relatório de mercado JÁ PUBLICADO** por quem tem base de respondentes real —
   instituto, associação de classe, plataforma de SaaS do setor (RD Station, HubSpot, Sebrae,
   CRECI/COFECI etc.), consultoria (Deloitte, Bain), agregador de benchmark (Focus Digital,
   Forge). É o **retrato estatístico** do nicho ou público.
2. **A voz de primeira pessoa** — o que quem vive o mercado (dono, profissional, e o cliente
   desse profissional) escreve espontaneamente: avaliação de app (App Store, Google Play),
   Reclame Aqui quando der, Reddit, fóruns, grupos, Google Reviews, marketplaces de serviço
   (GetNinjas), anúncio de vaga. É onde mora a dor que nenhum relatório publica, e onde a
   pesquisa feita por gente de verdade se diferencia da pesquisa que lê slide.

O produto é o **retrato completo do momento do mercado**: as dores de quem opera e de quem é
cliente dele, **como esse mercado usa IA (ou se ainda não usa de forma objetiva)**, **para onde
ele está indo** e **o que está acontecendo agora** — fechado em ângulos de abordagem e onde
você entra.

Isto não produz proposta nem copy final. Produz o mapa de dores com que se escreve proposta,
copy e pergunta de abertura depois — e o rascunho de onde você entra.

Serve pra dois destinos diferentes, decididos no Step 1:
- **Pesquisa de mercado** (`pesquisas/<tema>/dores.md`) — quando o alvo é um segmento que você
  pretende atacar com uma oferta/implementação.
- **Frente de conteúdo** (`conteudo/<tema>/dores.md`) — quando o alvo é um público pra atrair
  com conteúdo de valor antes de vender qualquer coisa. **Isto nunca vira nicho de
  implementação por conta própria.** Se não estiver claro qual dos dois é, o Step 1 pergunta —
  nunca assume.

Ao final, aprovado o `dores.md`, o pipeline gera o **PDF com todos os dados coletados** — ver
`output-examples.md` (seção "Gerar o PDF") e `steps/step-05-aprovacao-final.md`.

---

## Fato e hipótese (sem exceção)

- `[FATO]` — número ou afirmação que aparece numa fonte identificada, **com link**, e que essa
  fonte diz de onde tirou (tamanho de amostra, ano, quem respondeu). Sem isso, não é fato. Na
  voz de primeira pessoa, `[FATO]` é a **citação literal com link e data** — ex.: avaliação de
  app, comentário de fórum. Sempre com denominador quando for número (ex.: "9 de 14 avaliações
  falam de X").
- `[HIPÓTESE]` — leitura em cima do fato, ainda não testada com nenhum dono real do nicho.

**Sempre o denominador.** "659 profissionais" ou "349 respondentes" — nunca "uma pesquisa
mostrou que a maioria...". Sem tamanho de amostra, o número é `[frágil]` (ver critérios) e não
sobe a `[FATO]` mesmo vindo de fonte com nome.

**Nenhum número deste squad vai pra proposta de cliente como prova.** Serve pra chegar na
conversa sabendo o terreno. O número que entra na proposta é o que o próprio dono do negócio
dá na descoberta.

---

## Passo 1 — Fixar o alvo e o destino

`<nicho ou público> · pesquisa de mercado OU frente de conteúdo · <recorte, se houver>`

Sem os dois primeiros elementos, não pesquisar — ver Step 1.

## Passo 2 — Achar as fontes (Rita Retrato)

### 2a. Relatório publicado primeiro

Buscar o relatório setorial mais próximo da realidade brasileira primeiro; internacional é
contorno, não retrato. Seeds de busca:

- `panorama de mercado <nicho> Brasil <ano>`
- `pesquisa setorial <nicho> Brasil`
- `<associação de classe ou conselho do nicho> pesquisa anual`
- `benchmark <nicho> Brasil relatório`
- `<plataforma de SaaS do setor> relatório anual <nicho>` (ex.: RD Station, Sebrae, CRECI)
- Internacional, só como contorno: `<nicho> industry report benchmark`, `<nicho> churn
  statistics`, `<nicho> agency/business survey`

Extrair TODO número relevante da fonte com etiqueta, link e denominador — sem interpretar
ainda. Interpretação é trabalho do Diego (Passo 3).

**Checar se o número é frágil antes de etiquetar `[FATO]`:** ver `criterios-de-selecao.md`.
Número de blog comercial sem metodologia publicada nunca sobe a fato — vira pergunta aberta pro
dono, nunca dado da proposta.

### 2b. A voz de primeira pessoa (o que diferencia esta pesquisa)

O relatório sozinho não é pesquisa de mercado — é leitura de slide. Complementar SEMPRE com a
voz de quem sente a dor, que responde diretamente ao que se quer saber:

| Fonte (grátis) | O que responde |
|---|---|
| **Avaliações de App Store / Google Play** | como a ferramenta cai na mão de quem opera, e o que o cliente reclama do serviço — literal, com nota e data |
| **Reddit / fóruns** (via `curl https://r.jina.ai/<URL>`) | a dor em primeira pessoa, em texto real recente (com Jina Reader dá grátis em sub públicas) |
| **Reclame Aqui** | queixa direta do cliente do empresário. O fetch costuma dar 403 — ler o resumo do buscador quando não abrir, e registrar a limitação |
| **Google Reviews de players** | a voz de quem compra o serviço, em volume |
| **GetNinjas / marketplaces de serviço** | **literalmente o que o cliente está procurando agora** — pedidos abertos, preço de referência, volume de demanda |
| **Anúncio de vaga do setor** | o que a operação precisa e não acha (ex.: "operador de CRM", "resposta no WhatsApp") — prova de adoção e de gargalo |
| **Instagram / LinkedIn de players e de profissionais** | como o setor se apresenta e o que comenta sobre o próprio trabalho — costuma dar pouco: registrar quando der pouco |

Seeds de busca desta camada (a voz de quem sente, não de quem vende):

- `<nicho> motivos de cancelamento`
- `<nicho> como escolher <serviço/profissional>`
- `<nicho> avaliações app`
- `<serviço> reclamações site:reclameaqui.com.br`
- `<nicho> difícil / frustrante / arrependimento`
- `<nicho> está difícil / mercado piorou / não está dando certo`
- `<nicho> vaga operador de crm / atendimento whatsapp`
- `GetNinjas <serviço>` (pedidos abertos)
- Reddit: `site:reddit.com <nicho> brasil reclamação`

**Regra: 2 camadas sempre.** Sempre rodar as duas — relatório E voz de primeira pessoa. Um
`dores.md` com só relatório cai no anti-pattern #15 (pesquisa que lê slide).

### 2c. As três perguntas que o relatório raramente responde (buscar de propósito)

1. **IA no nicho** — como usam ou se ainda não usam de forma objetiva. Buscar: survey quando
   existir (`<nicho> inteligência artificial uso pesquisa`), e **evidência observável** quando
   não existir: players com bot de WhatsApp/site, anúncio de vaga pedindo operação de
   ferramenta, tooling que o setor adota, o que os grandes anunciam sobre IA. Registrar o que
   NÃO existe também — "nenhum player do nicho usa chatbot" é dado.
2. **Direção do mercado** — para onde vai: modelo de cobrança emergindo, migração de
   comportamento de consumo, concentração em grandes, regulação a caminho, o que muda na
   operação nos próximos 12–24 meses.
3. **Atualidade** — o que está acontecendo agora (últimos ~6 meses): notícia relevante,
   regulação nova, crise ou pico setorial, movimento recente dos grandes. Seeds: `<nicho>
   notícias <mês/ano>`, `<nicho> lei regulamentação <ano>`, `<nicho> crise <ano>`, `<nicho>
   fechou/abriu`.

## Passo 3 — Diagnosticar as dores (Diego Diagnóstico)

Agrupar os fatos brutos da Rita em categorias que fizerem sentido pro nicho (não existe lista
fixa — num estudo podem ser identidade/posicionamento, gestão/processo, comercial,
margem/gente; em outro nicho pode ser outra divisão). Camadas obrigatórias:

1. **A dor de quem opera o negócio** (o dono, o profissional).
2. **A dor de quem é cliente desse negócio**, em duas metades:
   - **A queixa** — por que ele cancela, reclama ou desiste. Nem todo nicho tem essa camada com
     dado disponível; se não achar, registrar a ausência em vez de inventar.
   - **A busca** — o que ele procura e como decide (critério de escolha, o que pesa: preço,
     resposta rápida, reputação, confiança). Costuma emergir de GetNinjas, reviews, fóruns.
3. **IA no nicho** — sempre que houver dado, virar seção própria com o estado de adoção; a
   **lacuna entre o que o mercado adotou e o que ainda não virou operação** (ex.: "76% usa IA,
   mas só 16% usa chatbot") é candidata a "o insight mais importante".
4. **Divergência como dado** — quando o setor vende uma dor e o cliente reclama de outra (o
   caso clássico: setor vende "lentidão", cliente reclama de "assédio"), a divergência é o
   achado, não uma falha. Destacar.

Cada categoria fecha com uma leitura `[HIPÓTESE]` que amarra os fatos e diz o que muda na
abordagem — nunca decorar número solto, sempre um eixo.

## Passo 4 — Cruzar e abrir (Vera Vitrine)

1. **Listar as ofertas possíveis** que o cruzamento das dores sugere — geralmente mais de uma.
   Pra cada uma: força, fraqueza, e se bate no ego de quem vai ouvir.
2. **Recomendar uma ordem de entrada**: dor de receita antes de dor de custo, o que não bate no
   ego antes do que bate. Nunca é ferramenta na abertura — ver `anti-patterns.md`.
3. **Calibrar a abertura pela adoção de IA do nicho** (dado da seção "IA no nicho"):
   - Nicho **já usa ferramenta mas não tem processo** → a dor é a lacuna; abertura aponta a
     distância entre o que já adotou e o que não virou operação.
   - Nicho **não usa nada de forma objetiva** → abertura por "passar a medir" e resposta ao
     lead, não por automação (que ele não vai reconhecer como dor dele).
4. **Ângulos de abertura, ranqueados por reconhecimento imediato** — do que a pessoa reconhece
   na hora ao que precisa pensar antes de responder. Todos em formato de **pergunta**, nunca
   afirmação — quem já ouve pitch todo dia reconhece afirmação e ativa defesa.
5. **O que este estudo não responde** — registrar o buraco, nunca disfarçar com suposição bem
   formatada. Geralmente inclui: quantas horas de verdade (só entrevista responde), quanto vale
   um cliente retido, o tamanho ideal do negócio-alvo, a voz real do dono (survey não é
   conversa), se esse público compra ajuda de fora.
6. **O que ficou de fora (e quanto custaria)** — o que a pesquisa não cobriu (fonte fechada,
   rede social privada, entrevista) e o custo pra fechar cada lacuna.
7. **Riscos do nicho/público** — ceticismo de quem já ouve pitch, risco de parecer que "copia" a
   competência de quem vai ouvir, ciclo de venda, sobreposição de mercado.
8. **A pergunta que decide** — a única coisa que nenhum dado respondeu e que só 3 a 5 conversas
   reais resolvem em uma semana.

## Passo 5 — Entregar

Aprovado o `dores.md`, gerar o **PDF com todos os dados coletados** (`dores.md` + `fontes.md`
num arquivo só). Ver `steps/step-05-aprovacao-final.md` e `scripts/gerar-pdf.js`.

## Limites (valem pros três agentes)

- Não escrever proposta. Não calcular preço.
- Não estimar quanto o cliente perde com estatística de internet — só o dono dá esse número.
- Não afirmar resultado ou case que não exista.
- Não prometer resultado que dependa de quem vai ouvir a abordagem.
- Nunca escrever que algo "converte" — só convergência, com denominador, e só quando há
  múltiplas fontes concordando.
- **Custo zero no padrão.** WebSearch, WebFetch e Jina Reader são grátis. Qualquer fonte que
  exija API paga é decisão do usuário, feita fora do squad — nunca automática (ver "Guarda de
  custo" em `criterios-de-selecao.md`).
