# Squad de Pesquisa de Dores de Mercado

Um squad de agentes (OpenSquad) que, dado um nicho ou público, **caça pesquisas e relatórios
de mercado já publicados** E a **voz de primeira pessoa** de quem vive o mercado — e devolve o
retrato completo do momento: as dores de quem opera e de quem é cliente, como o nicho usa IA,
para onde o mercado vai e o que está acontecendo agora.

Cada fato sai etiquetado com fonte, link e amostra (`[FATO]`/`[HIPÓTESE]`), o documento fecha
com **ângulos de abertura** testados e vira um **PDF** pronto pra reunião.

## O que ele entrega

Um `dores.md` + `fontes.md` + PDF com:

- **0. A amostra** — o que entrou e o que não entrou na pesquisa, viés declarado
- **1. O retrato do mercado** — tamanho, tendência, contexto do setor
- **2. IA no nicho** — adoção real (ou a ausência dela, que também é dado)
- **3. Direção do mercado** — para onde vai
- **4. Atualidade** — o que está acontecendo agora
- **5. A dor de quem opera o negócio** — o dono, o profissional
- **6. A dor de quem é cliente desse negócio** — a queixa E a busca
- **Onde você entra** — ofertas possíveis, ordem de entrada, riscos
- **Ângulos de abertura** — perguntas ranqueadas pelo teste dos 8 segundos
- **A pergunta que decide**

## Como funciona

1. **Step 1 (checkpoint)** — você diz o nicho/público e o destino da pesquisa.
2. **Step 2 (Rita Retrato)** — busca relatório publicado + voz de primeira pessoa + IA no
   nicho + direção + atualidade, tudo com link, amostra e ano.
3. **Step 3 (Diego Diagnóstico)** — organiza os fatos em categorias de dor, cada uma com uma
   leitura `[HIPÓTESE]`.
4. **Step 4 (Vera Vitrine)** — cruza tudo e escreve as ofertas, ângulos de abertura, lacunas,
   riscos e a pergunta que decide.
5. **Step 5 (checkpoint)** — você aprova e o PDF é gerado.

Custo de execução: **US$ 0,00** (WebSearch + WebFetch + Jina Reader, todos gratuitos).

## Como usar

```bash
npm install          # instala marked + playwright (usados no gerador de PDF)
```

1. Configure `_opensquad/_memory/company.md` e `preferences.md` com o seu contexto.
2. Dispare o squad com `/pesquisa-de-dores <nicho>` — ex.: `/pesquisa-de-dores imobiliárias`.
3. O Step 1 pergunta o destino: `pesquisas/<tema>/dores.md` (pra embasar uma oferta) ou
   `conteudo/<tema>/dores.md` (pra frente de conteúdo).

### Requisitos

- Node.js (para o gerador de PDF — `scripts/gerar-pdf.js`)
- Playwright com Chromium instalado (`npx playwright install chromium`)
- O motor do OpenSquad roda em qualquer IDE que execute comandos e leia/escreva arquivos

## Estrutura

```
squad-pesquisa-mercado/
├── squads/pesquisa-de-dores/   # o squad completo
│   ├── squad.yaml              # definição + skills + data
│   ├── squad-party.csv         # manifest dos agentes
│   ├── agents/                 # Rita Retrato, Diego Diagnóstico, Vera Vitrine
│   │   └── <agente>/tasks/     # tasks de cada agente
│   ├── pipeline/               # pipeline.yaml + steps + data (método, critérios, anti-patterns)
│   └── _memory/                # memória do squad
├── _opensquad/                 # o motor (runner, skills engine, architect, prompts, best-practices)
├── scripts/gerar-pdf.js        # gerador de PDF genérico
├── package.json
└── CLAUDE.md                   # como rodar e criar squads novos
```

## Criar seu próprio squad

O motor inclui o fluxo completo do Arquiteto: discovery → (investigation) → design → build.
Veja `CLAUDE.md` e `_opensquad/core/architect.agent.yaml`.
