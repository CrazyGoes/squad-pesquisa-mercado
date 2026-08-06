---
type: checkpoint
outputFile: squads/pesquisa-de-dores/output/alvo.md
---

# Step 1: Fixar o Alvo e o Destino

Step de entrada. Nada roda antes dele, e nada roda depois dele sem os dois elementos fixados.

Dois motivos pra ser checkpoint:

1. **O destino decide a natureza do trabalho.** `pesquisas/<tema>/dores.md` é pesquisa de
   mercado que embasa uma oferta/implementação. `conteudo/<tema>/dores.md` é frente de
   conteúdo — atrair com valor antes de vender qualquer coisa, nunca vira nicho de implementação
   por conta própria. Errar essa escolha silenciosamente é o anti-pattern #10.
2. **Se `dores.md` já existe no destino**, a pesquisa pode custar quase zero — reusar em vez de
   repetir é o padrão.

## Context Loading

- `pipeline/data/metodo-de-pesquisa.md` — Passo 1
- `pipeline/data/anti-patterns.md` — itens 10 e 11
- `CLAUDE.md` da raiz — regras do projeto sobre destino de pesquisa

## Process

### 1. Ler o que já veio

Se o usuário já disse o nicho/público junto do comando, não perguntar de novo.

### 2. Perguntar o destino, sempre — nunca inferir

> "Isso é uma **pesquisa de mercado pra embasar uma oferta** (vai pra `pesquisas/`) ou uma
> **frente de conteúdo** (atrair com valor, ainda sem virar nicho, vai pra `conteudo/`)?"

### 3. Checar se `dores.md` já existe no destino provável

Listar `pesquisas/` e `conteudo/` e checar `<destino>/dores.md`.

**Se existir, parar e perguntar** — nunca repesquisar por reflexo:

> "Já existe `dores.md` em `<destino>`, pesquisado em `<data>`. O que você quer fazer?
> 1. Reusar como está (custo zero)
> 2. Atualizar com pesquisa nova (ex.: você trouxe uma fonte nova, ou o documento envelheceu)
> 3. Refazer do zero"

Se ele trouxe uma fonte nova (PDF, link) pra enriquecer um `dores.md` existente, isso é opção 2
— rodar o pipeline normalmente, mas o Step 2 (Rita) começa já com essa fonte na mão em vez de
buscar do zero, e o resultado é uma versão mais completa do mesmo documento, não um substituto.

### 4. Fixar o alvo

`<nicho ou público> · pesquisa de mercado OU frente de conteúdo`

Recorte é opcional aqui — dores de mercado costumam valer pro nicho inteiro, diferente de uma
pesquisa de concorrentes que precisa de recorte + região.

### 5. Confirmar antes de soltar o pipeline

> "Alvo: `<nicho/público>` · destino: `<pesquisas ou conteudo>/<pasta>/dores.md`. Vou buscar
> pesquisa de mercado já publicada, nunca concorrente/site. Custo US$ 0,00. Fecha?"

## Output Format

```markdown
# Alvo — <data>

`<nicho ou público>` · destino: `<pesquisas|conteudo>/<pasta>/dores.md`

- **Nicho/público:** <...>
- **Tipo:** pesquisa de mercado / frente de conteúdo
- **Pasta:** <destino completo>

## dores.md existente
- Existe? sim / não
- Se sim: pesquisado em <data>
- Decisão: reusar / atualizar (com que material novo) / refazer do zero
```

## Veto Conditions

Reject and redo if ANY of these are true:

1. O pipeline seguiu sem o usuário confirmar explicitamente pesquisa de mercado vs. frente de
   conteúdo.
2. `<destino>/dores.md` existia e o pipeline seguiu pesquisando do zero sem perguntar.
3. A pasta de destino não foi decidida antes do Step 2.
