# Anti-patterns

O que mata um dores.md. Cada item aqui é um veto: se aparecer no output, o step volta.

---

## 1. Subir número frágil a `[FATO]`

Blog comercial de quem vende o que está sugerindo (ex.: empresa de automação citando "40-60% do
tempo é administrativo") nunca é `[FATO]`, mesmo com número redondo e citável. Ver
`criterios-de-selecao.md`. Vira pergunta aberta pro dono, nunca dado de proposta.

## 2. Afirmar sem link e sem denominador

Todo `[FATO]` carrega link de fonte primária **e** o tamanho da amostra ("659 profissionais",
"349 respondentes"). Falta um dos dois, o número é `[frágil]`, nunca `[FATO]`.

## 3. Citar case ou resultado que não existe

Se não há projeto entregue a cliente, nenhuma linha do dores.md pode sugerir o contrário, nem
por descuido de linguagem.

## 4. Prometer resultado que depende de quem vai ouvir a abordagem

Nada de "isso reduz seu churn em 20%". Garantia só sobre o que está sob seu controle.

## 5. Estimar quanto o dono perde com estatística de internet

O dores.md pode dizer "83% das agências ficaram abaixo da meta de vendas em 2025 `[FATO]`" e
parar aí — nunca "isso significa que você está perdendo R$ X". Esse número só existe com o
próprio dono, na conversa.

## 6. Recomendar ferramenta como primeira oferta

Se a "Oferta A" recomendada de abertura for produto/automação sem estratégia e processo antes,
o step pulou etapa. Ver Passo 4 do método: a ordem é sempre dor de receita antes de dor de
custo, o que não bate no ego antes do que bate.

## 7. Nomear a dor no vocabulário da tecnologia

"Ausência de automação inteligente" não é como o dono fala. Nomear no vocabulário dele. Palavras
proibidas no dores.md: "solução de IA", "transformação digital", "automação inteligente",
"implantação de agentes".

## 8. Afirmação em vez de pergunta nos ângulos de abertura

Todo ângulo de abertura em `vera-vitrine` é uma pergunta, nunca uma afirmação sobre o negócio de
quem vai ouvir. Quem ouve pitch todo dia reconhece afirmação e ativa defesa profissional. Ver
Passo 4 do método.

## 9. Esconder amostra fraca

Se só achou 1 fonte fraca ou os dados são majoritariamente internacionais, dizer isso na cara —
nunca escrever como se fosse retrato completo do Brasil.

## 10. Confundir pesquisa de mercado com frente de conteúdo

Este squad escreve em dois destinos possíveis (`pesquisas/<tema>/` ou `conteudo/<tema>/`), e a
escolha é sempre do usuário, nunca inferida pelo squad. Ver Step 1. Gerar `dores.md` em
`pesquisas/` sem confirmação explícita transforma silenciosamente uma frente de conteúdo em
alvo de oferta — quebra a decisão de destino.

## 11. Repesquisar por reflexo

Se `dores.md` já existe no destino, não repesquisar do zero sem perguntar. Ver Step 1.

## 12. Terminar em resumo animador

O dores.md termina em riscos e na "pergunta que decide", nunca num parágrafo de "o potencial é
enorme!". Ver Passo 4, item 5 e 6, do método.

## 13. Gastar em API paga sem checar saldo

Este squad roda inteiro em WebSearch + WebFetch + Jina Reader (todos grátis). Nenhum agente
chama API paga — ver `criterios-de-selecao.md`, "Guarda de custo".

## 14. Cadência de texto gerado por IA

O texto final (achado central, ângulos de abertura, pergunta que decide) é revisado antes de
virar versão final: corta travessão em excesso, vocabulário de IA, paralelismo forçado ("não é
só X, é Y") e final genérico animador.

## 15. Pesquisa que lê slide — depender só de relatório publicado

Relatório sem voz de primeira pessoa é leitura de slide, não pesquisa de mercado. Se o
`dores.md` saiu sem nenhuma citação de primeira pessoa (avaliação de app, Reddit, Reclame
Aqui, GetNinjas, review) com link e data, o step volta — a Rita tem que rodar a camada 2b do
método. E o contrário também: voz solta sem nenhum relatório com amostra é fofoca com link.

## 16. Entregar o dores.md sem responder "como esse mercado usa IA"

IA no nicho é seção obrigatória, mesmo que a resposta seja "não usa nada de forma objetiva"
(que é a melhor resposta, aliás). Entregar o documento sem o estado de adoção ignora a pergunta
que decide a oferta. Falta de survey não desobriga — entra a evidência observável: bot no
site/WhatsApp dos players, vaga de "operador de CRM", o que os grandes anunciam sobre IA, o que
o nicho ainda não tem.

## 17. Confundir "queixa" com "busca" do cliente do empresário

A dor do cliente do negócio tem duas metades, e uma não cobre a outra. Só "por que ele
cancela/reclama" sem "o que ele procura e como decide" deixa a abordagem na defensiva — saber
o que ele busca é onde mora a oferta. A seção do cliente precisa das duas, cada uma com dado
ou com a ausência registrada.

## 18. Ignorar a divergência setor × cliente

Quando o que o setor vende (ex.: "respondemos rápido") é exatamente o oposto do que o cliente
reclama (ex.: "eles não param de me ligar"), isso é o achado mais forte do documento — não uma
falha de pesquisa. Divergência é dado, e se destaca em bloco próprio, não some no meio da
lista.

## 19. Abrir por automação em nicho que ainda não usa IA

A ordem de entrada se calibra pela adoção de IA do nicho (ver método, Passo 4, item 3). Nicho
que não usa nada não reconhece "vou automatizar seu atendimento" como dor — abertura é por
medir e responder lead. Nicho que já usa ferramenta mas não tem processo: a dor é a lacuna.
Recomendar automação pra quem ainda não mede é o mesmo erro do anti-pattern #6 em outra roupa.

## 20. Esquecer o PDF final

Aprovado o `dores.md`, o PDF com todos os dados é entregável obrigatório — ver
`steps/step-05-aprovacao-final.md`. A pesquisa que fica só em arquivo de texto é pesquisa que
não chega à reunião.
