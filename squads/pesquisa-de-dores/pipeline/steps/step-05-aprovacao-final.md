---
type: checkpoint
outputFile: squads/pesquisa-de-dores/output/aprovacao.md
---

# Step 5: Aprovação Final + PDF

Apresentar `<destino>/dores.md` completo ao usuário. Mostrar:

- Quantas fontes primárias entraram e quantas foram descartadas por fragilidade
- As duas camadas: o que veio de relatório e o que veio de voz de primeira pessoa
- O "insight mais importante", se emergiu algum (lacuna de IA ou divergência)
- A ordem de entrada recomendada (e como a adoção de IA calibrou) e o ângulo de abertura #1
- A pergunta que decide

Perguntar:

> "Dores.md pronto em `<destino>/dores.md`. Aprova, quer ajuste em alguma seção, ou quer que
> algum step rode de novo?"

Se pedir ajuste, voltar ao step relevante (Rita se falta fonte ou camada, Diego se a leitura
não bateu, Vera se a abertura ou o cruzamento não convenceram) com o feedback específico.

## Gerar o PDF (entregável obrigatório)

**Aprovado o dores.md, gerar o PDF com todos os dados coletados** — é o que chega à reunião.
Comando (ver `output-examples.md`, seção "Gerar o PDF", e `scripts/gerar-pdf.js`):

```
node scripts/gerar-pdf.js "<destino>/dores.md" "<título>" "<subtítulo>" "<data por extenso>" "<rótulo do rodapé>"
```

- O PDF sai em `<destino>/dores.pdf` (o script salva no mesmo caminho do `.md`).
- O título do PDF é o do nicho/público; o subtítulo resume o foco (ex.: "Dores, demanda e onde
  você entra").
- Conferir que o arquivo foi criado e o tamanho é plausível (o script imprime `PDF: <caminho> |
  <tamanho> KB`). Se o `node_modules` faltar, avisar o usuário — não pular a etapa.

## Output Format

```markdown
# Aprovação — <data>

- Destino: <destino>/dores.md
- Fontes primárias: <N> (relatório: <M> · primeira pessoa: <K>)
- Insight mais importante: <sim/não — qual>
- Adoção de IA do nicho: <já usa sem processo / não usa nada / outra>
- Decisão do usuário: aprovado / ajuste em <step> / refazer <step>
- PDF: <destino>/dores.pdf gerado em <data>
```

## Veto Conditions

Reject and redo if ANY of these are true:

1. O pipeline seguiu sem o usuário aprovar o `dores.md`.
2. O PDF não foi gerado depois da aprovação (anti-pattern #20).
3. O PDF foi gerado antes da aprovação — PDF de dores não aprovado não existe.
