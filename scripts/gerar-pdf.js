const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const { chromium } = require('playwright');

const alvo = process.argv[2];
if (!alvo) {
  console.error('uso: node scripts/gerar-pdf.js <caminho-do-md> [titulo] [subtitulo] [data por extenso] [rotulo do rodape]');
  process.exit(1);
}
const md = fs.readFileSync(alvo, 'utf8');

const titulo = process.argv[3] || 'Relatório';
const subtitulo = process.argv[4] || '';
const dataExtenso = process.argv[5] || new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
const dataCurta = new Date().toLocaleDateString('pt-BR');
const rotulo = process.argv[6] || 'pesquisa de mercado';

// Tira o H1 do markdown: a capa já dá o título.
const corpo = marked.parse(md.replace(/^# .*\n/, ''));

const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<style>
  @page { size: A4; margin: 18mm 16mm 20mm; }
  * { box-sizing: border-box; }
  body { font-family: "Segoe UI", system-ui, sans-serif;
         color: #242424; font-size: 10.5pt; line-height: 1.62; margin: 0; }

  /* ---- capa: quase-preto com grid hairline ---- */
  .capa { position: relative; height: 258mm; margin: -18mm -16mm 0; padding: 42mm 22mm 0;
          background: rgb(8,9,14); color: #fff; page-break-after: always; overflow: hidden; }
  .capa::before { content:""; position:absolute; inset:0;
    background-image: linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px);
    background-size: 26px 26px; }
  .capa > * { position: relative; }
  .capa h1 { font-family: "Segoe UI", system-ui, sans-serif; font-weight: 700;
             font-size: 33pt; line-height: 1.08; letter-spacing: -.02em; margin: 0 0 8mm; }
  .capa .sub { font-size: 12pt; color: #AFAFAF; max-width: 118mm; line-height: 1.5; }
  .capa .meta { position: absolute; bottom: 26mm; font-size: 9pt; color: #898989;
                border-top: 1px solid rgba(255,255,255,.16); padding-top: 5mm; width: calc(100% - 44mm); }
  .capa .meta b { color: #D6D6D6; font-weight: 600; }

  h2 { font-family: "Segoe UI", system-ui, sans-serif; font-weight: 700; font-size: 15pt;
       line-height: 1.22; margin: 11mm 0 4mm; padding-bottom: 2.5mm;
       border-bottom: 2px solid #242424; page-break-after: avoid; }
  h3 { font-family: "Segoe UI", system-ui, sans-serif; font-weight: 600; font-size: 11.5pt;
       margin: 7mm 0 2.5mm; page-break-after: avoid; }
  p { margin: 0 0 3.2mm; }
  strong { font-weight: 600; }
  a { color: #434343; text-decoration: none; border-bottom: 1px solid #D6D6D6; }

  code { font-family: "Consolas", monospace; font-size: 8.6pt; background: #F0F0F0;
         padding: 1px 5px; border-radius: 3px; color: #434343; white-space: nowrap; }
  h2 code { background: #242424; color: #fff; font-size: 8pt; vertical-align: middle; }

  blockquote { margin: 3.5mm 0; padding: 3.5mm 5mm; background: #FAFAFA;
               border-left: 3px solid #898989; page-break-inside: avoid; font-size: 10pt; }
  blockquote p { margin: 0 0 1.5mm; }
  blockquote p:last-child { margin: 0; }

  table { width: 100%; border-collapse: collapse; margin: 4mm 0; font-size: 9pt;
          page-break-inside: avoid; }
  th { background: #242424; color: #fff; font-weight: 600; text-align: left;
       padding: 2.6mm 3mm; font-size: 8.6pt; }
  td { padding: 2.4mm 3mm; border-bottom: 1px solid #E4E4E4; vertical-align: top; }
  tr:nth-child(even) td { background: #FAFAFA; }

  ul, ol { margin: 0 0 3.5mm; padding-left: 5.5mm; }
  li { margin-bottom: 1.8mm; }
  hr { border: none; border-top: 1px solid #D6D6D6; margin: 9mm 0; }
</style></head><body>

<div class="capa">
  <h1>${titulo.replace(/\|/g, "<br>")}</h1>
  <p class="sub">${subtitulo}</p>
  <div class="meta">
    <b>Relatório de pesquisa</b> &nbsp;·&nbsp; ${dataExtenso}<br>
    <b>Uso interno.</b> Nada aqui vira número em proposta sem passar pela regra de que o
    número que entra na proposta é o que o próprio dono do negócio dá na descoberta.
  </div>
</div>

${corpo}
</body></html>`;

const saidaHtml = alvo.replace(/.md$/, '.html');
fs.writeFileSync(saidaHtml, html);

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'networkidle' });
  const saida = alvo.replace(/.md$/, '.pdf');
  await p.pdf({
    path: saida,
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate:
      '<div style="width:100%;font-size:7.5pt;color:#898989;padding:0 16mm;' +
      'font-family:system-ui;display:flex;justify-content:space-between;">' +
      `<span>${rotulo} · ${dataCurta}</span>` +
      '<span class="pageNumber"></span></div>',
    margin: { top: '18mm', bottom: '20mm', left: '16mm', right: '16mm' },
  });
  await b.close();
  console.log('PDF:', saida, '|', (fs.statSync(saida).size / 1024).toFixed(0), 'KB');
})();
