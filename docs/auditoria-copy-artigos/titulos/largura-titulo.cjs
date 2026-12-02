// Largura de um título no resultado do Google (Google Sans, 22 px), somada caractere a caractere.
// A tabela foi medida no próprio resultado de busca em 02/12/2026. Sem kerning: nos títulos conferidos na tela,
// a conta ficou de 0 a 6 px acima da largura real. Serve para o seoTitle dos artigos em alfabeto latino.
// Uso: node docs/auditoria-copy-artigos/titulos/largura-titulo.cjs "Título 1" "Título 2"
const T = {"0":14.19,"1":8.36,"2":11.572,"3":11.77,"4":13.046,"5":12.386,"6":12.254,"7":11.638,"8":12.122,"9":12.254,"A":14.74,"B":13.332,"C":15.959,"D":15.466,"E":12.122,"F":11.682,"G":17.358,"H":15.356,"I":5.39,"J":11.231,"K":13.772,"L":11.198,"M":19.052,"N":15.576,"O":17.914,"P":12.672,"Q":17.914,"R":12.892,"S":12.364,"T":11.836,"U":14.366,"V":13.882,"W":20.768,"X":13.882,"Y":13.09,"Z":12.584,"a":11.575,"b":13.137,"c":11.905,"d":13.137,"e":12.493,"f":7.909,"g":13.027,"h":12.408,"i":4.972,"j":5.401,"k":11.11,"l":4.642,"m":19.25,"n":12.342,"o":13.112,"p":12.942,"q":13.049,"r":8.25,"s":10.406,"t":7.945,"u":12.342,"v":11.308,"w":17.094,"x":10.714,"y":11.352,"z":10.714," ":5.104,":":5.236,";":5.412,",":5.236,".":5.236,"!":5.236,"?":11.088,"%":18.216,"+":12.276,"-":9.702,"/":6.171,"(":7.106,")":7.106,"'":3.96,"’":4.928,"|":5.214,"•":8.382,"$":11.924,"&":13.816,"ª":10.428,"º":11.33,"á":11.575,"à":11.575,"â":11.575,"ã":11.575,"é":12.493,"ê":12.493,"í":4.994,"ó":13.112,"ô":13.112,"õ":13.112,"ú":12.342,"ç":11.905,"Á":14.74,"É":12.122,"Í":5.39,"Ó":17.914,"Ú":14.366,"Ç":15.959,"…":15.356};
const SUFIXO = ' - Em Casa com Cecília'; // o getReviewDocumentTitle anexa ao título de 42 caracteres ou menos
const CORTE = 42;

function largura(texto) {
  let px = 0;
  const semMedida = [];
  for (const ch of texto) {
    if (T[ch] === undefined) { semMedida.push(ch); px += 12; } else px += T[ch];
  }
  return { px: Math.round(px), semMedida };
}

// 590 px é a régua. De 591 a 600 o título ainda apareceu inteiro; de 601 a 614 uns aparecem e outros não; de 615 em diante, corta.
// "curto" é o título de 42 caracteres ou menos que só passa de 590 px por causa do nome do site: nos casos vistos,
// o Google mostrou o título inteiro e tirou o nome do site.
function medir(seoTitle) {
  const comNomeDoSite = seoTitle.length <= CORTE;
  const { px, semMedida } = largura(comNomeDoSite ? seoTitle + SUFIXO : seoTitle);
  const pxSemNome = largura(seoTitle).px;
  const veredito = px <= 590 ? 'cabe' : comNomeDoSite ? 'curto' : px <= 600 ? 'sem folga' : px < 615 ? 'arriscado' : 'corta';
  return { seoTitle, caracteres: seoTitle.length, comNomeDoSite, px, pxSemNome, semMedida, veredito };
}

module.exports = { largura, medir };

if (require.main === module) {
  for (const t of process.argv.slice(2)) {
    const m = medir(t);
    const aviso = m.semMedida.length ? ` [sem medida, contados como 12 px: ${m.semMedida.join(' ')}]` : '';
    const nome = m.comNomeDoSite ? ` com o nome do site (${m.pxSemNome} px sem ele)` : '';
    console.log(`${m.veredito.padEnd(9)} ${String(m.px).padStart(4)} px${nome} | ${String(m.caracteres).padStart(2)} caracteres | ${t}${aviso}`);
  }
}
