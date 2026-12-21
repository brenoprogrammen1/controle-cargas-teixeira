"use strict";
/* Controle de Cargas — Teixeira (standalone GitHub Pages)
   Dados SOMENTE no localStorage deste navegador. Sem sincronização entre aparelhos. */

const PRODUTOS = [
"Q. R. TRAD TEIXEIRA 10X100G T","Q. R. TRAD TEIXEIRA 100X100G T","Q. R. TRAD TEIXEIRA 100X100G S",
"Q. R. TRAD TEIXEIRA 25X40G T","Q. R. TRAD TEIXEIRA 250X40G T","Q. R. TRAD TEIXEIRA 250X40G S",
"Q. R. TRAD TEIXEIRA 10X100G T P80G L100G","Q.R. TRAD TEIXEIRA 100X100G T P80G L100G",
"Q.R. TRAD TEIXEIRA 100X100G S P80G L100G","Q. R. TRAD. TEIXEIRA SACHET 125X8G S",
"Q. R. TRAD. TEIXEIRA 12X10X8G (PACK)","Q. R. GRANEL FINO INDUSTRIAL TEIX 25KG",
"Q. R. GRANEL FINO TEIXEIRA 10X1KG","Q. R. PREMIUM TEIXEIRA 25X40G T",
"Q. R. PREMIUM TEIXEIRA 250X40G T","Q. R. PREMIUM TEIXEIRA 250X40G S",
"Q. R. PREM TEIXEIRA SACHET 100X10G CX","Q. R. PREM POTE TEIXEIRA 15X100G",
"Q. R. PREM POTE TEIXEIRA 60X100G","Q. R. GROSSO TEIXEIRA 25X40G T",
"Q. R. GROSSO TEIXEIRA 250X40G T","Q. R. GROSSO TEIXEIRA 250X40G S",
"Q. R. GROSSO MERCADAO 25X40G","Q. R. MESTRE CUCA 25X40G T","Q. R. MESTRE CUCA 250X40G T",
"Q. R. MESTRE CUCA 250X40G S","Q.R. BX TEOR GORDURA TEIXEIRA 25X40G T",
"Q.R. BX TEOR GORDURA TEIXEIRA 250X40G T","Q.R. BX TEOR GORDURA TEIXEIRA 250X40G S",
"PETISCO DE QUEIJO TEIXEIRA 40G","MANTEIGA TEIXEIRA 24X200G C/ SAL",
"MANTEIGA TEIXEIRA 12X500G C/ SAL","MANTEIGA BLOCO TEIXEIRA 5KG C/ SAL",
"MANTEIGA TABLETE TEIXEIRA 24X200G C/ SAL","MANTEIGA TEIXEIRA S/ SAL 24X200G PT",
"MANTEIGA TEIXEIRA S/ SAL 12X500G PT","MANTEIGA BLOCO TEIXEIRA 10KG C/ SAL",
"MANTEIGA BLOCO TEIXEIRA 5KG S/ SAL","MANTEIGA TABLETE TEIXEIRA 24X200G S/ SAL",
"MANTEIGA CREMOSA TEIXEIRA 24X200G C/ SAL","MANTEIGA CREMOSA TEIXEIRA 12X500G C/ SAL",
"MANTEMIX MESTRE CUCA 24X200G C/ SAL","MANTEIGA BLOCO TEIXEIRA 10KG S/ SAL",
"MANTEMIX MESTRE CUCA 12X500G C/ SAL","MANTEIGA ZERO/L. TEIXEIRA 24X200G C/ SAL",
"QUEIJO MINAS 24 PÇ","QUEIJO MINAS 12 PÇ","Q PARMESAO FORMA 5KG TEIXEIRA",
"Q MONTANHES FORMA 5KG TEIXEIRA","Q MONTANHES CUNHA 350G TEIXEIRA",
"Q MONTANHES FORMA 5KG MESTRE CUCA","Q MONTANHES CUNHA 350G MESTRE CUCA",
"Q. PARMESÃO FORMA TEIXEIRA","Q PROOSDIJ FORMA 5KG RESERVA","Q. PARMESÃO CUNHA TEIXEIRA",
"Q PARMESAO FORMA 5KG RESERVA","Q. MONTANHES FORMA TEIXEIRA",
"RICOTA FRESCA 400G TEIXEIRA - (CX C/28 UNID)","Q. MONTANHES CUNHA TEIXEIRA",
"RICOTA FRESCA 400G TEIXEIRA - (CX C/12 UNID)","Q. TROPICAL FORMA MESTRE CUCA",
"Q PROOSDIJ CUNHA 180G RESERVA","Q. TROPICAL CUNHA MESTRE CUCA",
"Q PARMESAO CUNHA 180G TEIXEIRA","Q. PARMESÃO PREMIUM FORMA TEIXEIRA",
"Q PARMESAO CUNHA 180G RESERVA","Q. PARMESÃO PREMIUM CUNHA TEIXEIRA",
"Q COALHO ESPETO 7X300G TEIXEIRA"
];

/* Aba PESOS VARIÁVEIS da planilha Estoque Geral Teixeira.
   catalogo = produto equivalente no catálogo de 68 (quantidade sincronizada). */
const PESOS_VARIAVEIS = [
  {codigo:"991601", nome:"Q MINAS PADRAO TEIXEIRA (CX C/24 UN)", catalogo:"QUEIJO MINAS 24 PÇ"},
  {codigo:"991600", nome:"Q MINAS PADRAO TEIXEIRA (CX C/12 UN)", catalogo:"QUEIJO MINAS 12 PÇ"},
  {codigo:"991415", nome:"Q MONTANHES CUNHA 350G TEIXEIRA", catalogo:"Q MONTANHES CUNHA 350G TEIXEIRA"},
  {codigo:"990062", nome:"Q MONTANHES CUNHA 350G MESTRE CUCA", catalogo:"Q MONTANHES CUNHA 350G MESTRE CUCA"},
  {codigo:"990061", nome:"Q MONTANHES FORMA 5KG MESTRE CUCA", catalogo:"Q MONTANHES FORMA 5KG MESTRE CUCA"},
  {codigo:"991414", nome:"Q MONTANHES FORMA 5KG TEIXEIRA", catalogo:"Q MONTANHES FORMA 5KG TEIXEIRA"},
  {codigo:"991403", nome:"Q PARMESAO FORMA 5KG TEIXEIRA", catalogo:"Q PARMESAO FORMA 5KG TEIXEIRA"},
  {codigo:"991701", nome:"Q PROOSDIJ FORMA 5KG RESERVA FAMILIA TEIXEIRA", catalogo:"Q PROOSDIJ FORMA 5KG RESERVA"},
  {codigo:"991703", nome:"Q PARMESAO FORMA 5KG RESERVA FAMILIA TEIXEIRA", catalogo:"Q PARMESAO FORMA 5KG RESERVA"},
  {codigo:"991801", nome:"RICOTA FRESCA 400G TEIXEIRA - (CX C/28 UNID)", catalogo:"RICOTA FRESCA 400G TEIXEIRA - (CX C/28 UNID)"},
  {codigo:"991802", nome:"RICOTA FRESCA 400G TEIXEIRA - (CX C/12 UNID)", catalogo:"RICOTA FRESCA 400G TEIXEIRA - (CX C/12 UNID)"}
];
const VARIAVEL_POR_CATALOGO = {};
PESOS_VARIAVEIS.forEach(p => { VARIAVEL_POR_CATALOGO[p.catalogo] = p; });

/* Ordenação por tipo de produto (pedido do Brenno):
   1º ralados ("Q. R." = queijo ralado), 2º manteigas (inclui MANTEMIX),
   3º queijos embalados e demais (inclui PETISCO DE QUEIJO).
   Dentro de cada grupo mantém a ordem atual do catálogo, para não separar
   variantes que a equipe já conhece. Nomes/códigos não mudam. */
const GRUPOS_PRODUTOS = [
  { id:"ralados", rotulo:"Ralados" },
  { id:"manteigas", rotulo:"Manteigas" },
  { id:"embalados", rotulo:"Queijos embalados" }
];
function grupoProduto(nome){
  const variavel = PESOS_VARIAVEIS.find(p => p.nome === nome);
  const n = normalizar(variavel ? variavel.catalogo : nome);
  if(n.startsWith("Q R ") || n.includes("RALADO")) return 0;
  if(n.startsWith("MANTEIGA") || n.startsWith("MANTEMIX")) return 1;
  return 2;
}
function indiceCatalogo(nome){
  const variavel = PESOS_VARIAVEIS.find(p => p.nome === nome);
  const i = PRODUTOS.indexOf(variavel ? variavel.catalogo : nome);
  return i < 0 ? Number.MAX_SAFE_INTEGER : i;
}
function compararProdutos(a, b){
  const g = grupoProduto(a) - grupoProduto(b);
  if(g) return g;
  const i = indiceCatalogo(a) - indiceCatalogo(b);
  if(i) return i;
  return String(a).localeCompare(String(b), "pt-BR");
}
function ordenarProdutos(lista){ return [...lista].sort(compararProdutos); }
const PRODUTOS_ORDENADOS = ordenarProdutos(PRODUTOS);
const PESOS_VARIAVEIS_ORDENADOS = [...PESOS_VARIAVEIS]
  .sort((a,b) => compararProdutos(a.catalogo, b.catalogo));

const CHAVE = "controleCargasTeixeira.v1";
const EMAIL_RELATORIO = "custos4@teixeira.com.br";
let revisaoPendente = null; // {cargas:[{numero, itens:{produto:qtd}}], naoReconhecidos:[], origem:""}

function novoId(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,8); }
function agoraISO(){ return new Date().toISOString(); }
function fmtDataHora(iso){
  if(!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR") + " " + d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
}
function fmtKg(v){ return Number(v||0).toLocaleString("pt-BR",{minimumFractionDigits:3,maximumFractionDigits:3}) + " kg"; }
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function normalizar(s){
  return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase()
    .replace(/[^A-Z0-9]+/g," ").replace(/\s+/g," ").trim();
}

function estadoPadrao(){
  return { responsavel:"", tema:"", cargas:[], selecionadaId:null };
}
let estado = carregar();
function carregar(){
  try{
    const bruto = localStorage.getItem(CHAVE);
    if(!bruto) return estadoPadrao();
    const e = JSON.parse(bruto);
    if(!e || !Array.isArray(e.cargas)) return estadoPadrao();
    e.cargas.forEach(normalizarCarga);
    return Object.assign(estadoPadrao(), e);
  }catch(err){ return estadoPadrao(); }
}
function salvar(){ try{ localStorage.setItem(CHAVE, JSON.stringify(estado)); }catch(err){} }
function normalizarCarga(c){
  c.previsto = c.previsto || {}; c.carregado = c.carregado || {};
  c.pesos = c.pesos || {}; c.incidentes = c.incidentes || [];
  c.status = c.status || "aberta"; c.ordem = c.ordem || 1;
  c.grupoId = c.grupoId || c.id;
  sincronizarPesos(c);
  return c;
}
function novaCarga(dados){
  const c = Object.assign({
    id:novoId(), grupoId:null, ordem:1, numero:1, rotulo:"Carga 1",
    placa:"", motorista:"", destino:"", responsavel:estado.responsavel,
    criadoEm:agoraISO(), atualizadoEm:agoraISO(), finalizadaEm:null,
    status:"aberta", previsto:{}, carregado:{}, pesos:{}, incidentes:[]
  }, dados||{});
  if(!c.grupoId) c.grupoId = c.id;
  return normalizarCarga(c);
}
function cargaSelecionada(){
  return estado.cargas.find(c => c.id === estado.selecionadaId) || estado.cargas[0] || null;
}
function totais(c){
  let previsto=0, carregado=0;
  const produtos = new Set([...Object.keys(c.previsto), ...Object.keys(c.carregado)]);
  produtos.forEach(p => { previsto += Number(c.previsto[p]||0); carregado += Number(c.carregado[p]||0); });
  return { previsto, carregado, falta: Math.max(0, previsto-carregado) };
}
function cargaCompleta(c){
  const t = totais(c);
  if(c.status === "finalizada") return true;
  if(t.previsto <= 0) return false;
  return Object.keys(c.previsto).every(p => Number(c.carregado[p]||0) >= Number(c.previsto[p]||0));
}
function bloqueio(c){
  if(!c) return null;
  const anteriores = estado.cargas
    .filter(x => x.grupoId === c.grupoId && x.ordem < c.ordem)
    .sort((a,b)=>a.ordem-b.ordem);
  const pendente = anteriores.find(x => !cargaCompleta(x));
  return pendente ? pendente : null;
}
function podeLancar(c){ return !!c && c.status !== "finalizada" && !bloqueio(c); }

/* Excluir carga: remove so aquela carga (lancamentos, pesos e incidentes vao junto,
   pois ficam dentro do objeto da carga). Outras cargas e saldos nao sao afetados;
   a regra sequencial e recalculada no render (excluir a anterior pendente libera a posterior). */
function resumoExclusao(c){
  const t = totais(c);
  const qtdPesos = Object.values(c.pesos||{}).reduce((n,l)=>n+(Array.isArray(l)?l.length:0),0);
  const linhas = [
    "Excluir a " + c.rotulo + (c.status==="finalizada" ? " (finalizada)" : "") + "?",
    "",
    "Placa: " + (c.placa||"-") + " · Motorista: " + (c.motorista||"-") +
      (c.destino ? " · Destino: " + c.destino : ""),
    "Caixas: " + t.carregado + " carregada(s) de " + t.previsto + " prevista(s) (falta " + t.falta + ")",
    "Pesos registrados: " + qtdPesos + " · Incidentes: " + (c.incidentes||[]).length,
    "",
    "A exclusão é definitiva neste aparelho e apaga os lançamentos, pesos e incidentes desta carga. As outras cargas não são afetadas."
  ];
  return linhas.join("\n");
}
function excluirCarga(id, confirmar){
  const indice = estado.cargas.findIndex(c => c.id === id);
  if(indice < 0) return false;
  const c = estado.cargas[indice];
  if(confirmar !== false && !confirm(resumoExclusao(c))) return false;
  estado.cargas.splice(indice,1);
  if(estado.selecionadaId === id){
    const proxima = estado.cargas[indice] || estado.cargas[indice-1] || null;
    estado.selecionadaId = proxima ? proxima.id : null;
  }
  salvar();
  return true;
}

/* Pesos variáveis: quantidade carregada = nº de pesos registrados (sem divergência). */
function sincronizarPesos(c){
  PESOS_VARIAVEIS.forEach(p => {
    const lista = c.pesos[p.nome];
    if(Array.isArray(lista) && lista.length){
      c.carregado[p.catalogo] = lista.length;
    } else if(Array.isArray(lista) && lista.length === 0 && c.carregado[p.catalogo] && c._pesosTocados && c._pesosTocados[p.nome]){
      c.carregado[p.catalogo] = 0;
    }
  });
}
function adicionarPeso(carga, produtoVariavel, pesoKg){
  const peso = Number(String(pesoKg).replace(",","."));
  if(!carga || !produtoVariavel || !(peso > 0)) return null;
  if(!Array.isArray(carga.pesos[produtoVariavel.nome])) carga.pesos[produtoVariavel.nome] = [];
  carga._pesosTocados = carga._pesosTocados || {};
  carga._pesosTocados[produtoVariavel.nome] = true;
  const registro = { peso, em: agoraISO(), responsavel: estado.responsavel || carga.responsavel || "" };
  carga.pesos[produtoVariavel.nome].push(registro); // nunca apaga os anteriores
  carga.carregado[produtoVariavel.catalogo] = carga.pesos[produtoVariavel.nome].length;
  carga.atualizadoEm = agoraISO();
  return registro;
}
function removerPeso(carga, produtoVariavel, indice){
  const lista = carga && carga.pesos[produtoVariavel.nome];
  if(!Array.isArray(lista) || indice < 0 || indice >= lista.length) return false;
  lista.splice(indice,1);
  carga._pesosTocados = carga._pesosTocados || {};
  carga._pesosTocados[produtoVariavel.nome] = true;
  carga.carregado[produtoVariavel.catalogo] = lista.length;
  carga.atualizadoEm = agoraISO();
  return true;
}

/* ---------- Leitura do Planejamento Produtivo (foto/OCR ou texto colado) ----------
   Usa SOMENTE as colunas PEDIDOS CARGA N. FABRICA/ESTOQUE/FALTA PRODUZIR são ignorados.
   Linha típica: CODIGO PRODUTO FABRICA ESTOQUE PEDIDOS1..N FALTA
   => os últimos (2 + N + 1) números inteiros da linha; pedidos = fatia do meio. */
const CODIGO_PARA_CATALOGO = {};
PESOS_VARIAVEIS.forEach(p => { CODIGO_PARA_CATALOGO[p.codigo] = p.catalogo; });
Object.assign(CODIGO_PARA_CATALOGO, {
  "990022":"Q. R. TRAD TEIXEIRA 25X40G T","991300":"Q.R. BX TEOR GORDURA TEIXEIRA 25X40G T",
  "991002":"Q. R. PREM TEIXEIRA SACHET 100X10G CX","991020":"Q. R. PREMIUM TEIXEIRA 25X40G T",
  "990004":"Q. R. TRAD TEIXEIRA 10X100G T","991017":"Q. R. GROSSO TEIXEIRA 25X40G T",
  "990025":"Q. R. TRAD TEIXEIRA 10X100G T P80G L100G","990019":"Q. R. TRAD. TEIXEIRA SACHET 125X8G S",
  "991023":"Q. R. GROSSO MERCADAO 25X40G","990058":"Q. R. MESTRE CUCA 25X40G T",
  "990023":"Q. R. TRAD TEIXEIRA 250X40G T","990005":"Q. R. TRAD TEIXEIRA 100X100G T",
  "991021":"Q. R. PREMIUM TEIXEIRA 250X40G T","990060":"Q. R. MESTRE CUCA 250X40G S",
  "990024":"Q. R. TRAD TEIXEIRA 250X40G S","990006":"Q. R. TRAD TEIXEIRA 100X100G S",
  "991302":"Q.R. BX TEOR GORDURA TEIXEIRA 250X40G S","991019":"Q. R. GROSSO TEIXEIRA 250X40G S",
  "990026":"Q. R. TRAD TEIXEIRA 100X100G T P80G L100G","990059":"Q. R. MESTRE CUCA 250X40G T",
  "991018":"Q. R. GROSSO TEIXEIRA 250X40G T","990027":"Q. R. TRAD TEIXEIRA 100X100G S P80G L100G",
  "994010":"MANTEIGA TEIXEIRA 24X200G C/ SAL","994027":"MANTEIGA CREMOSA TEIXEIRA 24X200G C/ SAL",
  "994009":"MANTEIGA TEIXEIRA 12X500G C/ SAL","994026":"MANTEIGA CREMOSA TEIXEIRA 12X500G C/ SAL",
  "994020":"MANTEIGA TEIXEIRA S/ SAL 24X200G PT","996004":"MANTEIGA TABLETE TEIXEIRA 24X200G C/ SAL",
  "995000":"MANTEIGA ZERO/L. TEIXEIRA 24X200G C/ SAL","996005":"MANTEIGA TABLETE TEIXEIRA 24X200G S/ SAL",
  "994023":"MANTEMIX MESTRE CUCA 24X200G C/ SAL","994019":"MANTEIGA TEIXEIRA S/ SAL 12X500G PT",
  "994024":"MANTEMIX MESTRE CUCA 12X500G C/ SAL","991900":"Q COALHO ESPETO 7X300G TEIXEIRA",
  "991413":"Q PARMESAO CUNHA 180G TEIXEIRA","991700":"Q PROOSDIJ CUNHA 180G RESERVA",
  "991702":"Q PARMESAO CUNHA 180G RESERVA"
});
function casarProduto(textoLinha){
  const norm = normalizar(textoLinha);
  const codigo = (textoLinha.match(/\b(99\d{4})\b/) || [])[1];
  if(codigo && CODIGO_PARA_CATALOGO[codigo]) return CODIGO_PARA_CATALOGO[codigo];
  let melhor = null, melhorNota = 0;
  const tokensLinha = new Set(norm.split(" "));
  PRODUTOS.forEach(p => {
    const tokens = normalizar(p).split(" ").filter(t => t.length > 1);
    if(!tokens.length) return;
    const acertos = tokens.filter(t => tokensLinha.has(t)).length;
    const nota = acertos / tokens.length;
    if(nota > melhorNota){ melhorNota = nota; melhor = p; }
  });
  return melhorNota >= 0.6 ? melhor : null;
}
function detectarQtdCargas(texto){
  const norm = normalizar(texto);
  const numeros = [...norm.matchAll(/PEDIDOS CARGA\s*(\d+)/g)].map(m => Number(m[1]));
  if(numeros.length) return Math.max(...numeros);
  const mencoes = (norm.match(/PEDIDOS CARGA/g) || []).length;
  return mencoes > 0 ? mencoes : 1;
}
function parsePlanejamentoText(texto, origem){
  const qtdCargas = Math.max(1, Math.min(9, detectarQtdCargas(texto)));
  const cargas = Array.from({length:qtdCargas}, (_,i)=>({ numero:i+1, itens:{} }));
  const naoReconhecidos = [];
  const linhas = String(texto||"").split(/\r?\n/);
  linhas.forEach(linha => {
    if(!linha.trim()) return;
    if(/PEDIDOS CARGA|FALTA PRODUZIR|PLANEJAMENTO|CODIGO/.test(normalizar(linha)) && !/\b99\d{4}\b/.test(linha)) return;
    const produto = casarProduto(linha);
    const tokens = linha.trim().split(/\s+/);
    const finais = [];
    for(let i=tokens.length-1;i>=0;i--){
      const t = tokens[i].replace(/[.,]$/,"");
      if(/^-?\d+$/.test(t)) finais.unshift(Number(t));
      else break;
    }
    const esperado = 2 + qtdCargas + 1; // FABRICA ESTOQUE PEDIDOS... FALTA
    let pedidos = null;
    if(finais.length >= esperado){
      pedidos = finais.slice(finais.length-esperado+2, finais.length-1);
    } else if(finais.length === qtdCargas){
      pedidos = finais; // linha já só com pedidos
    } else if(finais.length > qtdCargas){
      pedidos = finais.slice(2, 2+qtdCargas);
    }
    if(!pedidos) return;
    if(!produto){
      const valores = {};
      pedidos.forEach((qtd, idx) => { if(qtd > 0) valores[idx+1] = qtd; });
      if(Object.keys(valores).length)
        naoReconhecidos.push({ codigo:(linha.match(/\b(99\d{4})\b/)||[])[1]||"",
          produto:linha.trim().slice(0,90), valores });
      return;
    }
    pedidos.forEach((qtd, idx) => {
      if(qtd > 0) cargas[idx].itens[produto] = (cargas[idx].itens[produto]||0) + qtd;
    });
  });
  return { qtdCargas, origem: origem||"texto/foto", naoReconhecidos,
    cargas: cargas.filter(c => Object.keys(c.itens).length) };
}

/* Linhas estruturadas (Excel/CSV): usa SOMENTE colunas PEDIDOS CARGA N. */
function numeroCelula(v){
  if(v == null || v === "") return 0;
  const n = Number(String(v).replace(/\./g,"").replace(",",".").replace(/[^0-9.-]/g,""));
  return isFinite(n) ? Math.round(n) : 0;
}
function parsePlanejamentoRows(linhas, origem){
  let mapa = null; // {codigo, produto, pedidos:{numero:coluna}}
  const porNumero = {}; const naoReconhecidos = [];
  (linhas||[]).forEach(linha => {
    if(!Array.isArray(linha)) return;
    const norm = linha.map(c => normalizar(c));
    const colsPedidos = {};
    norm.forEach((c,i) => {
      const m = c.match(/PEDIDOS CARGA\s*(\d+)/);
      if(m) colsPedidos[Number(m[1])] = i;
    });
    if(Object.keys(colsPedidos).length && norm.some(c => c.includes("PRODUTO"))){
      mapa = { codigo: norm.findIndex(c => c.includes("CODIGO")),
               produto: norm.findIndex(c => c.includes("PRODUTO")),
               pedidos: colsPedidos };
      return;
    }
    if(!mapa) return;
    const codigo = mapa.codigo >= 0 ? String(linha[mapa.codigo]==null?"":linha[mapa.codigo]).trim() : "";
    const nome = mapa.produto >= 0 ? String(linha[mapa.produto]==null?"":linha[mapa.produto]).trim() : "";
    if(!codigo && !nome) return;
    if(/^(CODIGO|PRODUTO)$/.test(normalizar(nome))) return;
    const valores = {};
    Object.entries(mapa.pedidos).forEach(([numero,col]) => {
      const qtd = numeroCelula(linha[col]);
      if(qtd > 0) valores[Number(numero)] = qtd;
    });
    if(!Object.keys(valores).length) return;
    const produto = (codigo && CODIGO_PARA_CATALOGO[codigo]) || casarProduto(codigo + " " + nome);
    if(!produto){ naoReconhecidos.push({ codigo, produto:nome||codigo, valores }); return; }
    Object.entries(valores).forEach(([numero,qtd]) => {
      const n = Number(numero);
      if(!porNumero[n]) porNumero[n] = { numero:n, itens:{} };
      porNumero[n].itens[produto] = (porNumero[n].itens[produto]||0) + qtd;
    });
  });
  const cargas = Object.values(porNumero).sort((a,b)=>a.numero-b.numero);
  return { qtdCargas: cargas.length ? Math.max(...cargas.map(c=>c.numero)) : 0,
    origem: origem||"planilha Excel", naoReconhecidos, cargas,
    temColunasPedidos: !!mapa };
}
function mesclarRevisoes(lista, origem){
  const porNumero = {}; const naoReconhecidos = []; let temColunas = false;
  lista.forEach(r => {
    if(r.temColunasPedidos) temColunas = true;
    (r.naoReconhecidos||[]).forEach(x => naoReconhecidos.push(x));
    (r.cargas||[]).forEach(cg => {
      if(!porNumero[cg.numero]) porNumero[cg.numero] = { numero:cg.numero, itens:{} };
      Object.entries(cg.itens).forEach(([p,q]) => {
        porNumero[cg.numero].itens[p] = (porNumero[cg.numero].itens[p]||0) + Number(q||0);
      });
    });
  });
  const cargas = Object.values(porNumero).sort((a,b)=>a.numero-b.numero);
  return { qtdCargas: cargas.length ? Math.max(...cargas.map(c=>c.numero)) : 0,
    origem, naoReconhecidos, cargas, temColunasPedidos: temColunas };
}
function parsePlanejamentoWorkbook(wb, origem){
  if(typeof XLSX === "undefined")
    throw new Error("Biblioteca de Excel não carregou. Verifique a internet e tente de novo.");
  const revisoes = (wb.SheetNames||[]).map(nomeAba => {
    const linhas = XLSX.utils.sheet_to_json(wb.Sheets[nomeAba], {header:1, raw:true, defval:""});
    return parsePlanejamentoRows(linhas, origem);
  });
  return mesclarRevisoes(revisoes, origem);
}
async function lerArquivoExcel(arquivo){
  if(typeof XLSX === "undefined")
    throw new Error("Biblioteca de Excel não carregou. Verifique a internet e tente de novo, ou lance o previsto manualmente.");
  const buffer = await arquivo.arrayBuffer();
  let wb;
  try{ wb = XLSX.read(buffer, {type:"array"}); }
  catch(err){ throw new Error("Arquivo de planilha inválido ou corrompido. Confira o arquivo ou lance o previsto manualmente."); }
  const revisao = parsePlanejamentoWorkbook(wb, "planilha Excel (" + arquivo.name + ")");
  if(!revisao.temColunasPedidos)
    throw new Error("Não encontrei colunas “PEDIDOS CARGA” nessa planilha. Confira se é o Planejamento Produtivo ou lance o previsto manualmente.");
  return revisao;
}
async function lerArquivoPdf(arquivo){
  if(typeof pdfjsLib === "undefined")
    throw new Error("Leitor de PDF não carregou. Verifique a internet e tente de novo, ou envie foto/lance manualmente.");
  try{
    if(!pdfjsLib.GlobalWorkerOptions.workerSrc)
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const buffer = await arquivo.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({data:buffer}).promise;
    let texto = "";
    for(let p=1;p<=pdf.numPages;p++){
      const pagina = await pdf.getPage(p);
      const conteudo = await pagina.getTextContent();
      const linhasMap = {};
      conteudo.items.forEach(item => {
        const y = Math.round(item.transform[5]);
        const chave = Object.keys(linhasMap).find(k => Math.abs(Number(k)-y) <= 2) || String(y);
        if(!linhasMap[chave]) linhasMap[chave] = [];
        linhasMap[chave].push({x:item.transform[4], str:item.str});
      });
      Object.keys(linhasMap).sort((a,b)=>Number(b)-Number(a)).forEach(k => {
        texto += linhasMap[k].sort((a,b)=>a.x-b.x).map(i=>i.str).join(" ") + "\n";
      });
    }
    if(texto.replace(/\s/g,"").length < 40)
      throw new Error("sem-texto");
    const revisao = parsePlanejamentoText(texto, "PDF (" + arquivo.name + ")");
    if(!revisao.cargas.length && !(revisao.naoReconhecidos||[]).length)
      throw new Error("sem-pedidos");
    return revisao;
  }catch(err){
    if(err && err.message === "sem-texto")
      throw new Error("Esse PDF parece escaneado (sem texto). Envie uma foto do planejamento para leitura OCR ou lance o previsto manualmente.");
    if(err && err.message === "sem-pedidos")
      throw new Error("Não encontrei quantidades de “PEDIDOS CARGA” nesse PDF. Confira se é o Planejamento Produtivo, envie foto ou lance manualmente.");
    throw new Error("Não consegui ler esse PDF. Confira o arquivo, envie foto ou lance o previsto manualmente.");
  }
}
async function lerArquivoPlanejamento(arquivo){
  const status = $("ocr-status");
  const nome = (arquivo.name||"").toLowerCase();
  try{
    if(arquivo.type && arquivo.type.startsWith("image/")){ await lerFoto(arquivo); return; }
    if(arquivo.type === "application/pdf" || nome.endsWith(".pdf")){
      status.textContent = "Lendo o PDF do planejamento...";
      const revisao = await lerArquivoPdf(arquivo);
      status.textContent = "PDF lido. Confira os valores abaixo antes de aplicar.";
      mostrarRevisao(revisao); return;
    }
    if(/\.(xlsx|xls|csv)$/.test(nome) || /spreadsheet|excel|csv/.test(arquivo.type||"")){
      status.textContent = "Lendo a planilha do planejamento...";
      const revisao = await lerArquivoExcel(arquivo);
      status.textContent = "Planilha lida. Confira os valores abaixo antes de aplicar.";
      mostrarRevisao(revisao); return;
    }
    status.textContent = "Formato não reconhecido. Envie foto, PDF ou planilha Excel (.xlsx, .xls, .csv) do planejamento.";
  }catch(err){
    status.textContent = err.message || "Não consegui ler esse arquivo. Tente foto ou lançamento manual.";
  }
}
function criarCargasDoPlanejamento(revisao){
  const grupoId = novoId();
  const criadas = revisao.cargas
    .filter(c => Object.values(c.itens).some(v => Number(v) > 0))
    .sort((a,b)=>a.numero-b.numero)
    .map(c => {
      const previsto = {};
      Object.entries(c.itens).forEach(([p,q])=>{ if(Number(q)>0) previsto[p]=Number(q); });
      return novaCarga({ grupoId, ordem:c.numero, numero:c.numero,
        rotulo:"Carga " + c.numero, previsto, destino:"" });
    });
  criadas.forEach(c => estado.cargas.push(c));
  if(criadas.length) estado.selecionadaId = criadas[0].id;
  salvar();
  return criadas;
}

/* ---------- Relatório Excel (dados) ---------- */
function dadosExcel(c){
  const quantidades = [
    ["RELATORIO DE CARGA","","","","","","","",""],
    ["carga", c.rotulo, "placa", c.placa||"", "motorista", c.motorista||"", "destino", c.destino||"", ""],
    ["responsavel", c.responsavel||estado.responsavel||"", "data/hora", fmtDataHora(c.criadoEm),
     "finalizada em", c.finalizadaEm ? fmtDataHora(c.finalizadaEm) : "", "", "", ""],
    ["produto","hora","quantidade","carga","previsto","falta","placa","motorista","responsavel"]
  ];
  const produtos = [...new Set([...Object.keys(c.previsto), ...Object.keys(c.carregado)])]
    .filter(p => Number(c.previsto[p]||0) > 0 || Number(c.carregado[p]||0) > 0)
    .sort(compararProdutos);
  produtos.forEach(p => {
    quantidades.push([p, fmtDataHora(c.atualizadoEm), Number(c.carregado[p]||0), c.destino||c.rotulo,
      Number(c.previsto[p]||0), Math.max(0, Number(c.previsto[p]||0)-Number(c.carregado[p]||0)),
      c.placa||"", c.motorista||"", c.responsavel||estado.responsavel||""]);
  });
  const t = totais(c);
  quantidades.push(["TOTAL","",t.carregado,"",t.previsto,t.falta,"","",""]);

  const pesos = [["produto","codigo","caixa","peso (kg)","data/hora","responsavel","carga","placa"]];
  PESOS_VARIAVEIS_ORDENADOS.forEach(p => {
    const lista = c.pesos[p.nome] || [];
    let total = 0;
    lista.forEach((r,i) => {
      total += Number(r.peso||0);
      pesos.push([p.nome, p.codigo, i+1, Number(r.peso||0), fmtDataHora(r.em),
        r.responsavel||"", c.rotulo, c.placa||""]);
    });
    if(lista.length){
      pesos.push([p.nome + " — TOTAL", p.codigo, lista.length, Number(total.toFixed(3)), "", "", c.rotulo, c.placa||""]);
    }
  });

  const incidentes = [["incidente","danos/perdas","horario","responsavel","setor","carga","placa"]];
  (c.incidentes||[]).forEach(i => {
    incidentes.push([i.descricao||"", i.perdas||"", i.hora||fmtDataHora(i.em),
      i.responsavel||"", i.setor||"", c.rotulo, c.placa||""]);
  });
  return { quantidades, pesos, incidentes };
}
function nomeArquivoExcel(c){
  const d = new Date(c.criadoEm || Date.now());
  const dd = String(d.getDate()).padStart(2,"0"), mm = String(d.getMonth()+1).padStart(2,"0");
  return "Relatorio_de_Carga_" + dd + "." + mm + "." + d.getFullYear() + "_" +
    c.rotulo.replace(/\s+/g,"") + (c.placa ? "_" + c.placa.replace(/[^A-Za-z0-9]/g,"") : "") + ".xlsx";
}
function gerarWorkbook(c){
  if(typeof XLSX === "undefined") throw new Error("Biblioteca de Excel não carregou. Verifique a internet e tente de novo.");
  const dados = dadosExcel(c);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(dados.quantidades), "quantidades");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(dados.pesos), "pesos variaveis");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(dados.incidentes), "incidentes");
  return wb;
}
/* Relatório profissional (ExcelJS): vermelho/branco, título, cabeçalhos,
   linhas alternadas, bordas, totais, larguras, freeze, filtro e impressão. */
const COR_VERMELHO = "C8102E", COR_VERMELHO_ESCURO = "8F0B21";
function estiloCelula(cell, opcoes){
  const o = opcoes||{};
  cell.font = { name:"Calibri", size:o.tamanho||11, bold:!!o.negrito,
    color:{argb:"FF"+(o.corFonte||"1A1A1A")} };
  if(o.fundo) cell.fill = { type:"pattern", pattern:"solid", fgColor:{argb:"FF"+o.fundo} };
  cell.alignment = { horizontal:o.alinhamento||"left", vertical:"center",
    wrapText:o.quebra!==false };
  const borda = { style:"thin", color:{argb:"FFD9D9D9"} };
  cell.border = { top:o.bordaTopo?{style:"medium",color:{argb:"FF"+COR_VERMELHO}}:borda,
    left:borda, right:borda, bottom:borda };
  if(o.formato) cell.numFmt = o.formato;
}
function montarAbaRelatorio(wb, nomeAba, dados, config){
  const ws = wb.addWorksheet(nomeAba);
  const nCol = config.larguras.length;
  const ultimaCol = String.fromCharCode(64+nCol);
  ws.columns = config.larguras.map(w => ({width:w}));
  ws.mergeCells("A1:"+ultimaCol+"1");
  const titulo = ws.getCell("A1");
  titulo.value = "RELATORIO DE CARGA";
  estiloCelula(titulo, {tamanho:16, negrito:true, corFonte:"FFFFFF", fundo:COR_VERMELHO, alinhamento:"center"});
  ws.getRow(1).height = 28;
  ws.mergeCells("A2:"+ultimaCol+"2");
  const sub = ws.getCell("A2");
  sub.value = config.subtitulo;
  estiloCelula(sub, {tamanho:11, negrito:true, corFonte:"FFFFFF", fundo:COR_VERMELHO_ESCURO, alinhamento:"center"});
  ws.getRow(2).height = 20;
  ws.mergeCells("A3:"+ultimaCol+"3");
  const info = ws.getCell("A3");
  info.value = config.info;
  estiloCelula(info, {tamanho:10, fundo:"FCE8EC", alinhamento:"center"});
  ws.getRow(3).height = 18;
  const linhaCab = 4;
  const cabecalho = dados[config.indiceCabecalho];
  cabecalho.forEach((valor,i) => {
    const cell = ws.getCell(linhaCab, i+1);
    cell.value = String(valor||"").toUpperCase();
    estiloCelula(cell, {negrito:true, corFonte:"FFFFFF", fundo:COR_VERMELHO, alinhamento:"center"});
  });
  ws.getRow(linhaCab).height = 24;
  let linha = linhaCab;
  dados.slice(config.indiceCabecalho+1).forEach((valores, idx) => {
    linha++;
    const ehTotal = /TOTAL/.test(String(valores[0]||""));
    valores.forEach((valor,i) => {
      const cell = ws.getCell(linha, i+1);
      cell.value = valor;
      estiloCelula(cell, {
        negrito: ehTotal,
        fundo: ehTotal ? "FCE8EC" : (idx%2 ? "FFF5F5" : "FFFFFF"),
        alinhamento: (config.alinhamentos && config.alinhamentos[i]) || (typeof valor==="number" ? "center" : "left"),
        formato: config.formatos && config.formatos[i],
        bordaTopo: ehTotal
      });
    });
    ws.getRow(linha).height = 18;
  });
  ws.views = [{ state:"frozen", ySplit: linhaCab }];
  if(linha > linhaCab)
    ws.autoFilter = { from:{row:linhaCab,column:1}, to:{row:linha,column:nCol} };
  ws.pageSetup = { orientation:"landscape", paperSize:9, fitToPage:true,
    fitToWidth:1, fitToHeight:0,
    margins:{left:0.35,right:0.35,top:0.5,bottom:0.5,header:0.25,footer:0.25} };
  ws.sheetProperties = { pageSetUpPr: { fitToPage: true } };
  ws.pageSetup.printTitlesRow = linhaCab + ":" + linhaCab;
  ws.headerFooter.oddHeader = "&C&\"Calibri,Bold\"RELATORIO DE CARGA - Teixeira";
  ws.headerFooter.oddFooter = "&CPágina &P de &N";
  return ws;
}
async function gerarRelatorioExcelJS(c){
  if(typeof ExcelJS === "undefined") throw new Error("sem-exceljs");
  const dados = dadosExcel(c);
  const wb = new ExcelJS.Workbook();
  wb.creator = "Controle de Cargas — Teixeira";
  wb.created = new Date();
  const infoBase = c.rotulo + "  •  Placa: " + (c.placa||"-") + "  •  Motorista: " +
    (c.motorista||"-") + "  •  Destino: " + (c.destino||"-");
  const infoResp = "Responsável: " + (c.responsavel||estado.responsavel||"-") +
    "  •  Data/hora: " + fmtDataHora(c.criadoEm) +
    (c.finalizadaEm ? "  •  Finalizada em: " + fmtDataHora(c.finalizadaEm) : "");
  montarAbaRelatorio(wb, "quantidades", dados.quantidades, {
    subtitulo: infoBase, info: infoResp, indiceCabecalho: 3,
    larguras:[46,17,13,18,11,11,13,20,20],
    formatos:[null,null,"#,##0",null,"#,##0","#,##0",null,null,null]
  });
  montarAbaRelatorio(wb, "pesos variaveis", dados.pesos, {
    subtitulo: "Pesos Variáveis — peso de cada caixa  •  " + infoBase, info: infoResp,
    indiceCabecalho: 0, larguras:[48,12,10,14,17,20,14,13],
    formatos:[null,null,"#,##0","#,##0.000",null,null,null,null]
  });
  montarAbaRelatorio(wb, "incidentes", dados.incidentes, {
    subtitulo: "Incidentes  •  " + infoBase, info: infoResp,
    indiceCabecalho: 0, larguras:[46,24,17,20,20,14,13], formatos:[]
  });
  return wb;
}
async function gerarArquivoExcel(c){
  try{
    const wb = await gerarRelatorioExcelJS(c);
    const buffer = await wb.xlsx.writeBuffer();
    return { dados:buffer, nome:nomeArquivoExcel(c), estilizado:true };
  }catch(err){
    if(typeof XLSX === "undefined")
      throw new Error("Biblioteca de Excel não carregou. Verifique a internet e tente de novo.");
    const wb = gerarWorkbook(c);
    return { dados:XLSX.write(wb,{bookType:"xlsx",type:"array"}),
      nome:nomeArquivoExcel(c), estilizado:false };
  }
}
async function baixarExcel(c){
  const arquivo = await gerarArquivoExcel(c);
  const blob = new Blob([arquivo.dados],
    {type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = arquivo.nome;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
  return arquivo;
}
function resumoTexto(c){
  const t = totais(c);
  const linhas = [
    "RELATORIO DE CARGA — " + c.rotulo,
    "Data/hora: " + fmtDataHora(c.criadoEm),
    "Responsável: " + (c.responsavel||estado.responsavel||""),
    "Placa: " + (c.placa||"-") + " | Motorista: " + (c.motorista||"-") + " | Destino: " + (c.destino||"-"),
    "Previsto: " + t.previsto + " cx | Carregado: " + t.carregado + " cx | Falta: " + t.falta + " cx"
  ];
  Object.keys(c.carregado).filter(p=>Number(c.carregado[p])>0).sort(compararProdutos)
    .forEach(p => linhas.push("- " + p + ": " + c.carregado[p] + " cx"));
  PESOS_VARIAVEIS_ORDENADOS.forEach(p => {
    const lista = c.pesos[p.nome] || [];
    if(lista.length){
      const total = lista.reduce((s,r)=>s+Number(r.peso||0),0);
      linhas.push("- " + p.nome + ": " + lista.length + " cx pesadas, " + fmtKg(total) +
        " (" + lista.map(r=>Number(r.peso).toLocaleString("pt-BR",{minimumFractionDigits:3})).join("; ") + ")");
    }
  });
  if((c.incidentes||[]).length){
    linhas.push("Incidentes:");
    c.incidentes.forEach(i => linhas.push("- " + (i.hora||"") + " " + (i.descricao||"") +
      " | perdas: " + (i.perdas||"-") + " | setor: " + (i.setor||"-") + " | resp.: " + (i.responsavel||"-")));
  }
  linhas.push("Relatório em Excel anexado/gerado pelo app Controle de Cargas.");
  return linhas.join("\n");
}

/* ---------- Interface ---------- */
const $ = id => document.getElementById(id);
let toastTimer = null;
function toast(msg){
  const el = $("toast"); el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>{ el.hidden = true; }, 3400);
}
function aplicarTema(){
  let tema = estado.tema;
  if(tema !== "dark" && tema !== "light"){
    tema = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", tema);
  $("btn-tema").textContent = tema === "dark" ? "☀️" : "🌙";
  $("btn-tema").setAttribute("aria-label", tema === "dark" ? "Usar tema claro" : "Usar tema escuro");
}
function mostrarAba(nome){
  ["carga","produtos","pesos","foto","incidentes","relatorio"].forEach(a => {
    $("aba-"+a).hidden = a !== nome;
  });
  document.querySelectorAll("#nav-abas button").forEach(b =>
    b.classList.toggle("ativa", b.dataset.aba === nome));
  window.scrollTo({top:0});
}
function tabelaFalta(c){
  const produtos = [...new Set([...Object.keys(c.previsto), ...Object.keys(c.carregado)])]
    .filter(p => Number(c.previsto[p]||0) > 0 || Number(c.carregado[p]||0) > 0).sort(compararProdutos);
  if(!produtos.length) return '<p class="vazio">Nenhum previsto ainda. Envie a foto do planejamento ou lance o previsto manualmente na aba Foto/Falta.</p>';
  let html = '<table class="tabela-falta"><thead><tr><th>Produto</th><th>Prev.</th><th>Carr.</th><th>Falta</th></tr></thead><tbody>';
  produtos.forEach(p => {
    const prev = Number(c.previsto[p]||0), carr = Number(c.carregado[p]||0), falta = Math.max(0, prev-carr);
    html += "<tr><td>"+esc(p)+"</td><td>"+prev+"</td><td>"+carr+"</td><td class='"+
      (falta>0?"falta-num":"ok-num")+"'>"+(falta>0?falta:"✓")+"</td></tr>";
  });
  return html + "</tbody></table>";
}
function render(){
  aplicarTema();
  const logado = !!estado.responsavel;
  $("tela-entrada").hidden = logado;
  $("app").hidden = !logado;
  $("nav-abas").hidden = !logado;
  $("topo-responsavel").textContent = logado ? "Responsável: " + estado.responsavel : "Teixeira";
  if(!logado) return;
  if(!estado.cargas.length){
    estado.selecionadaId = null;
    $("lista-cargas").innerHTML = '<p class="vazio">Nenhuma carga neste aparelho ainda. Crie uma carga manual ou suba o Planejamento Produtivo (foto, PDF ou Excel).</p>';
    $("aviso-bloqueio").hidden = true;
    $("carga-titulo").textContent = "Nenhuma carga";
    $("carga-meta").textContent = "Crie uma carga manual ou suba o planejamento para começar.";
    $("res-previsto").textContent = 0; $("res-carregado").textContent = 0; $("res-falta").textContent = 0;
    $("barra-progresso").style.width = "0%";
    ["input-placa","input-motorista","input-destino"].forEach(id => { $(id).value = ""; $(id).disabled = true; });
    $("btn-finalizar").disabled = true;
    $("btn-finalizar").textContent = "✅ FINALIZAR CARGA";
    $("btn-excluir-carga").hidden = true; $("btn-excluir-carga").disabled = true;
    $("lista-falta").innerHTML = '<p class="vazio">Nenhuma carga selecionada.</p>';
    $("lista-falta-foto").innerHTML = '<p class="vazio">Nenhuma carga selecionada.</p>';
    $("lista-produtos").innerHTML = '<p class="vazio">Nenhuma carga selecionada.</p>';
    $("lista-pesos").innerHTML = '<p class="vazio">Nenhuma carga selecionada.</p>';
    $("lista-incidentes").innerHTML = '<p class="vazio">Nenhuma carga selecionada.</p>';
    $("btn-incidente").disabled = true;
    $("link-whatsapp").href = "#"; $("link-email").href = "#";
    $("lista-historico").innerHTML = '<p class="vazio">Nenhuma carga no histórico.</p>';
    return;
  }
  if(!cargaSelecionada()) estado.selecionadaId = estado.cargas[0].id;
  const c = cargaSelecionada();
  const bloq = bloqueio(c);
  const lancavel = podeLancar(c);

  // Seletor de cargas
  $("lista-cargas").innerHTML = estado.cargas.map(x => {
    const t = totais(x), b = bloqueio(x);
    const selo = x.status === "finalizada" ? '<span class="selo ok">finalizada</span>'
      : b ? '<span class="selo cinza">🔒 aguardando ' + esc(b.rotulo) + "</span>"
      : cargaCompleta(x) ? '<span class="selo ok">completa</span>' : '<span class="selo">aberta</span>';
    return '<button type="button" class="carga-chip' + (x.id===c.id?" selecionada":"") +
      (b?" bloqueada":"") + (x.status==="finalizada"?" finalizada":"") + '" data-carga="' + x.id + '">' +
      "<strong>" + esc(x.rotulo) + " " + selo + "</strong>" +
      "<small>" + esc(x.placa || "sem placa") + " · " + t.carregado + "/" + t.previsto +
      " cx · falta " + t.falta + "<br>" + fmtDataHora(x.criadoEm) + "</small></button>";
  }).join("");
  document.querySelectorAll("[data-carga]").forEach(el =>
    el.addEventListener("click", () => { estado.selecionadaId = el.dataset.carga; salvar(); render(); }));
  $("aviso-bloqueio").hidden = !bloq;
  if(bloq) $("aviso-bloqueio").textContent = "🔒 " + c.rotulo + " ainda não pode receber lançamentos: uma carga não atravessa a outra. Complete ou finalize a " + bloq.rotulo + " primeiro. Você pode visualizar esta carga.";

  // Aba Carga
  const t = totais(c);
  $("carga-titulo").textContent = c.rotulo + (c.status==="finalizada" ? " — finalizada" : "");
  $("carga-meta").textContent = "Responsável: " + (c.responsavel||estado.responsavel) +
    " · Registrada em " + fmtDataHora(c.criadoEm) +
    (c.finalizadaEm ? " · Finalizada em " + fmtDataHora(c.finalizadaEm) : "") +
    " · Dados só neste aparelho";
  $("res-previsto").textContent = t.previsto;
  $("res-carregado").textContent = t.carregado;
  $("res-falta").textContent = t.falta;
  $("barra-progresso").style.width = (t.previsto ? Math.min(100, t.carregado/t.previsto*100) : 0) + "%";
  [["input-placa","placa"],["input-motorista","motorista"],["input-destino","destino"]].forEach(([id,campo])=>{
    const el = $(id);
    if(document.activeElement !== el) el.value = c[campo] || "";
    el.disabled = !lancavel;
  });
  $("btn-excluir-carga").hidden = false; $("btn-excluir-carga").disabled = false;
  $("btn-finalizar").disabled = c.status === "finalizada";
  $("btn-finalizar").textContent = c.status === "finalizada" ? "✅ CARGA FINALIZADA" : "✅ FINALIZAR CARGA";
  $("lista-falta").innerHTML = tabelaFalta(c);
  $("lista-falta-foto").innerHTML = tabelaFalta(c);

  renderProdutos(c, lancavel);
  renderPesos(c, lancavel);
  renderIncidentes(c, lancavel);
  renderRelatorio(c);
}
function renderProdutos(c, lancavel){
  const busca = normalizar($("busca-produto").value || "");
  const soPrevistos = $("check-so-previstos").checked;
  const lista = PRODUTOS_ORDENADOS.filter(p => {
    if(busca && !normalizar(p).includes(busca)) return false;
    if(soPrevistos && !(Number(c.previsto[p]||0) > 0)) return false;
    return true;
  });
  let grupoAtual = -1;
  $("lista-produtos").innerHTML = lista.length ? lista.map(p => {
    const cabecalho = grupoProduto(p) !== grupoAtual
      ? '<h3 class="grupo-produtos">' + GRUPOS_PRODUTOS[grupoAtual = grupoProduto(p)].rotulo + "</h3>"
      : "";
    const prev = Number(c.previsto[p]||0), carr = Number(c.carregado[p]||0);
    const falta = Math.max(0, prev-carr);
    const variavel = VARIAVEL_POR_CATALOGO[p];
    const sub = (prev ? "Previsto " + prev + " · " + (falta ? '<span class="falta-num">falta ' + falta + "</span>" : '<span class="ok-num">completo ✓</span>') : "Sem previsto") +
      (variavel ? ' · <span class="selo">peso variável</span>' : "");
    const controle = variavel
      ? '<button type="button" class="btn btn-secundario" data-ir-pesos="' + esc(variavel.nome) + '" ' + (lancavel?"":"disabled") + ">⚖️ " + carr + " cx<br>pesar</button>"
      : '<div class="stepper"><button type="button" data-menos="' + esc(p) + '" ' + (lancavel?"":"disabled") + ' aria-label="Diminuir">−</button>' +
        '<input type="number" min="0" step="1" inputmode="numeric" value="' + carr + '" data-qtd="' + esc(p) + '" ' + (lancavel?"":"disabled") + ' aria-label="Caixas de ' + esc(p) + '">' +
        '<button type="button" class="mais" data-mais="' + esc(p) + '" ' + (lancavel?"":"disabled") + ' aria-label="Aumentar">+</button></div>';
    return cabecalho + '<div class="produto"><div class="produto-info"><div class="produto-nome">' + esc(p) +
      '</div><div class="produto-sub">' + sub + "</div></div>" + controle + "</div>";
  }).join("") : '<p class="vazio">Nenhum produto encontrado.</p>';

  document.querySelectorAll("[data-mais]").forEach(b => b.addEventListener("click", () => alterarQtd(b.dataset.mais, 1)));
  document.querySelectorAll("[data-menos]").forEach(b => b.addEventListener("click", () => alterarQtd(b.dataset.menos, -1)));
  document.querySelectorAll("[data-qtd]").forEach(inp => inp.addEventListener("change", () => {
    const c2 = cargaSelecionada(); if(!podeLancar(c2)) return render();
    c2.carregado[inp.dataset.qtd] = Math.max(0, Math.floor(Number(inp.value)||0));
    c2.atualizadoEm = agoraISO(); salvar(); render();
  }));
  document.querySelectorAll("[data-ir-pesos]").forEach(b => b.addEventListener("click", () => {
    mostrarAba("pesos");
    const alvo = document.querySelector('[data-peso-input="' + CSS.escape(b.dataset.irPesos) + '"]');
    if(alvo){ alvo.scrollIntoView({behavior:"smooth", block:"center"}); setTimeout(()=>alvo.focus(), 350); }
  }));
}
function alterarQtd(produto, delta){
  const c = cargaSelecionada(); if(!podeLancar(c)) return;
  c.carregado[produto] = Math.max(0, Number(c.carregado[produto]||0) + delta);
  c.atualizadoEm = agoraISO(); salvar(); render();
}
function renderPesos(c, lancavel){
  $("lista-pesos").innerHTML = PESOS_VARIAVEIS_ORDENADOS.map(p => {
    const lista = c.pesos[p.nome] || [];
    const total = lista.reduce((s,r)=>s+Number(r.peso||0),0);
    const media = lista.length ? total/lista.length : 0;
    const prev = Number(c.previsto[p.catalogo]||0);
    const itens = lista.map((r,i) =>
      '<li><span class="peso-valor">Cx ' + (i+1) + ": " + fmtKg(r.peso) + '</span>' +
      '<span class="peso-meta">' + fmtDataHora(r.em) + (r.responsavel ? " · " + esc(r.responsavel) : "") + "</span>" +
      '<button type="button" class="btn-mini" data-corrigir-peso="' + esc(p.nome) + "|" + i + '" ' + (lancavel?"":"disabled") + ">Corrigir</button>" +
      '<button type="button" class="btn-mini perigo" data-remover-peso="' + esc(p.nome) + "|" + i + '" ' + (lancavel?"":"disabled") + ">Remover</button></li>"
    ).join("");
    return '<div class="peso-produto"><h3>' + esc(p.nome) + '</h3>' +
      '<p class="meta">Código ' + p.codigo + (prev ? " · Previsto " + prev + " cx · Falta " + Math.max(0, prev-lista.length) + " cx" : "") + "</p>" +
      "<p><strong>" + lista.length + " caixa(s) pesada(s)</strong> · Total <strong>" + fmtKg(total) + "</strong>" +
      (lista.length ? " · Média " + fmtKg(media) : "") + "</p>" +
      '<div class="peso-linha"><input type="number" min="0" step="0.001" inputmode="decimal" placeholder="Peso da caixa (kg) Ex.: 13,250" data-peso-input="' + esc(p.nome) + '" ' + (lancavel?"":"disabled") + ' aria-label="Peso da caixa de ' + esc(p.nome) + '">' +
      '<button type="button" class="btn btn-primario" data-adicionar-peso="' + esc(p.nome) + '" ' + (lancavel?"":"disabled") + ">+ Adicionar caixa</button></div>" +
      (lista.length ? '<ul class="lista-pesos">' + itens + "</ul>" : '<p class="meta">Nenhuma caixa pesada ainda nesta carga.</p>') +
      "</div>";
  }).join("");

  document.querySelectorAll("[data-adicionar-peso]").forEach(b => b.addEventListener("click", () => {
    const nome = b.dataset.adicionarPeso;
    const produto = PESOS_VARIAVEIS.find(p => p.nome === nome);
    const inp = document.querySelector('[data-peso-input="' + CSS.escape(nome) + '"]');
    const c2 = cargaSelecionada();
    if(!podeLancar(c2)){ toast("Esta carga está bloqueada ou finalizada."); return; }
    const reg = adicionarPeso(c2, produto, inp.value);
    if(!reg){ toast("Digite um peso válido em kg."); inp.focus(); return; }
    salvar(); render(); mostrarAba("pesos");
    toast("Caixa " + c2.pesos[nome].length + " registrada: " + fmtKg(reg.peso));
    const novo = document.querySelector('[data-peso-input="' + CSS.escape(nome) + '"]');
    if(novo) novo.focus();
  }));
  document.querySelectorAll("[data-peso-input]").forEach(inp => inp.addEventListener("keydown", e => {
    if(e.key === "Enter"){ e.preventDefault();
      document.querySelector('[data-adicionar-peso="' + CSS.escape(inp.dataset.pesoInput) + '"]').click(); }
  }));
  document.querySelectorAll("[data-remover-peso]").forEach(b => b.addEventListener("click", () => {
    const [nome, idx] = b.dataset.removerPeso.split("|");
    const produto = PESOS_VARIAVEIS.find(p => p.nome === nome);
    const c2 = cargaSelecionada();
    const reg = (c2.pesos[nome]||[])[Number(idx)];
    if(!reg) return;
    if(!confirm("Remover a caixa " + (Number(idx)+1) + " (" + fmtKg(reg.peso) + ") de " + nome + "?")) return;
    removerPeso(c2, produto, Number(idx)); salvar(); render(); mostrarAba("pesos");
    toast("Peso removido.");
  }));
  document.querySelectorAll("[data-corrigir-peso]").forEach(b => b.addEventListener("click", () => {
    const [nome, idx] = b.dataset.corrigirPeso.split("|");
    const c2 = cargaSelecionada();
    const reg = (c2.pesos[nome]||[])[Number(idx)];
    if(!reg) return;
    const novo = prompt("Corrigir peso da caixa " + (Number(idx)+1) + " de " + nome + " (kg):",
      String(reg.peso).replace(".",","));
    if(novo === null) return;
    const peso = Number(String(novo).replace(",","."));
    if(!(peso > 0)){ toast("Peso inválido."); return; }
    reg.peso = peso; reg.corrigidoEm = agoraISO(); c2.atualizadoEm = agoraISO();
    salvar(); render(); mostrarAba("pesos"); toast("Peso corrigido para " + fmtKg(peso));
  }));
}
function renderIncidentes(c, lancavel){
  if(!$("inc-responsavel").value) $("inc-responsavel").value = estado.responsavel || "";
  $("btn-incidente").disabled = !lancavel;
  $("lista-incidentes").innerHTML = (c.incidentes||[]).length ? c.incidentes.map(i =>
    '<div class="incidente"><p><strong>' + esc(i.descricao||"Incidente") + "</strong></p>" +
    "<p>Hora: " + esc(i.hora||fmtDataHora(i.em)) + " · Responsável: " + esc(i.responsavel||"-") +
    " · Setor: " + esc(i.setor||"-") + "</p><p>Perdas/danos: " + esc(i.perdas||"-") + "</p></div>"
  ).join("") : '<p class="vazio">Nenhum incidente nesta carga.</p>';
}
function renderRelatorio(c){
  const texto = resumoTexto(c);
  $("link-whatsapp").href = "https://api.whatsapp.com/send?text=" + encodeURIComponent(texto);
  $("link-email").href = "mailto:" + EMAIL_RELATORIO +
    "?subject=" + encodeURIComponent("Relatório de Carga — " + c.rotulo + (c.placa ? " — " + c.placa : "")) +
    "&body=" + encodeURIComponent(texto + "\n\n(Anexe o arquivo Excel baixado pelo app.)");
  $("lista-historico").innerHTML = estado.cargas.slice().reverse().map(x => {
    const t = totais(x);
    return '<div class="historico-item"><p><strong>' + esc(x.rotulo) + "</strong> " +
      (x.status==="finalizada" ? '<span class="selo ok">finalizada</span>' : '<span class="selo">aberta</span>') + "</p>" +
      "<p>" + fmtDataHora(x.criadoEm) + " · Placa " + esc(x.placa||"-") + " · Motorista " + esc(x.motorista||"-") +
      " · " + t.carregado + "/" + t.previsto + " cx · Resp. " + esc(x.responsavel||"-") + "</p>" +
      '<div class="linha-botoes"><button type="button" class="btn btn-secundario" data-reabrir="' + x.id + '">' +
      (x.status==="finalizada" ? "Reabrir carga" : "Abrir carga") + "</button>" +
      '<button type="button" class="btn btn-secundario" data-excel="' + x.id + '">Baixar Excel</button>' +
      '<button type="button" class="btn btn-secundario btn-excluir-historico" data-excluir="' + x.id + '">🗑️ Excluir carga</button></div></div>';
  }).join("");
  document.querySelectorAll("[data-reabrir]").forEach(b => b.addEventListener("click", () => {
    const x = estado.cargas.find(y => y.id === b.dataset.reabrir);
    if(x && x.status === "finalizada"){
      if(!confirm("Reabrir a " + x.rotulo + " para novos lançamentos?")) return;
      x.status = "aberta"; x.finalizadaEm = null;
    }
    estado.selecionadaId = b.dataset.reabrir; salvar(); render(); mostrarAba("carga");
  }));
  document.querySelectorAll("[data-excel]").forEach(b => b.addEventListener("click", async () => {
    const x = estado.cargas.find(y => y.id === b.dataset.excel);
    try{ await baixarExcel(x); toast("Excel baixado."); }
    catch(err){ toast(err.message); }
  }));
  document.querySelectorAll("[data-excluir]").forEach(b => b.addEventListener("click", () => {
    const x = estado.cargas.find(y => y.id === b.dataset.excluir);
    if(!x) return;
    const rotulo = x.rotulo;
    if(!excluirCarga(x.id, true)) return;
    render(); mostrarAba("relatorio"); toast(rotulo + " excluída deste aparelho.");
  }));
}

/* ---------- Revisão da foto/texto ---------- */
function mostrarRevisao(revisao){
  revisaoPendente = revisao;
  const caixa = $("revisao-foto");
  const naoRec = (revisao && revisao.naoReconhecidos) || [];
  if(!revisao || (!revisao.cargas.length && !naoRec.length)){
    caixa.innerHTML = '<p class="aviso-bloqueio">Não consegui ler quantidades de “Pedidos Carga” nesse arquivo. Tente foto mais reta e nítida, PDF/planilha do Planejamento Produtivo, cole o texto ou lance o previsto manualmente acima.</p>';
    return;
  }
  const opcoesProduto = '<option value="">Ignorar este item</option>' +
    PRODUTOS_ORDENADOS.map(p => '<option value="' + esc(p) + '">' + esc(p) + "</option>").join("");
  const blocoNaoRec = naoRec.length
    ? '<div class="revisao-carga"><h3>Itens não reconhecidos no catálogo</h3>' +
      '<p class="meta">Escolha o produto correspondente ou deixe em “Ignorar este item”.</p>' +
      naoRec.map((item,i) =>
        '<div class="revisao-linha"><span>' + esc((item.codigo?item.codigo+" ":"") + item.produto) +
        " — " + Object.entries(item.valores).map(([n,q])=>"Carga "+n+": "+q+" cx").join(", ") + "</span>" +
        '<select data-nao-reconhecido="' + i + '" aria-label="Produto correspondente">' + opcoesProduto + "</select></div>"
      ).join("") + "</div>"
    : "";
  caixa.innerHTML = "<h3>Confira antes de aplicar</h3>" +
    '<p class="meta">Origem: ' + esc(revisao.origem||"foto/texto") +
    '. Só foram lidas as colunas PEDIDOS CARGA. Corrija qualquer valor (0 remove o item). Cada carga vira um carregamento separado, sem reaproveitar saldo.</p>' +
    revisao.cargas.map((cg,ci) =>
      '<div class="revisao-carga"><h3>Carga ' + cg.numero + "</h3>" +
      Object.entries(cg.itens).sort((a,b) => compararProdutos(a[0], b[0])).map(([p,q]) =>
        '<div class="revisao-linha"><span>' + esc(p) + '</span>' +
        '<input type="number" min="0" step="1" inputmode="numeric" value="' + q +
        '" data-revisao="' + ci + "|" + esc(p) + '" aria-label="Previsto de ' + esc(p) + ' na Carga ' + cg.numero + '"> cx</div>'
      ).join("") + "</div>"
    ).join("") + blocoNaoRec +
    '<button id="btn-aplicar-revisao" class="btn btn-primario btn-grande" type="button">Aplicar e criar carga(s)</button>' +
    '<button id="btn-cancelar-revisao" class="btn btn-secundario btn-grande" type="button">Cancelar</button>';
  $("btn-aplicar-revisao").addEventListener("click", () => {
    document.querySelectorAll("[data-revisao]").forEach(inp => {
      const corte = inp.dataset.revisao.indexOf("|");
      const ci = Number(inp.dataset.revisao.slice(0,corte));
      const produto = inp.dataset.revisao.slice(corte+1);
      revisaoPendente.cargas[ci].itens[produto] = Math.max(0, Math.floor(Number(inp.value)||0));
    });
    document.querySelectorAll("[data-nao-reconhecido]").forEach(sel => {
      const item = (revisaoPendente.naoReconhecidos||[])[Number(sel.dataset.naoReconhecido)];
      if(!item || !sel.value) return;
      Object.entries(item.valores).forEach(([numero,qtd]) => {
        let cg = revisaoPendente.cargas.find(x => x.numero === Number(numero));
        if(!cg){ cg = {numero:Number(numero), itens:{}}; revisaoPendente.cargas.push(cg); }
        cg.itens[sel.value] = (cg.itens[sel.value]||0) + Number(qtd||0);
      });
    });
    revisaoPendente.cargas.sort((a,b)=>a.numero-b.numero);
    const criadas = criarCargasDoPlanejamento(revisaoPendente);
    revisaoPendente = null; caixa.innerHTML = "";
    render(); mostrarAba("carga");
    toast(criadas.length + " carga(s) criada(s) a partir do planejamento.");
  });
  $("btn-cancelar-revisao").addEventListener("click", () => {
    revisaoPendente = null; caixa.innerHTML = ""; toast("Leitura cancelada.");
  });
  if(caixa.scrollIntoView) caixa.scrollIntoView({behavior:"smooth"});
}
async function lerFoto(arquivo){
  const status = $("ocr-status");
  if(typeof Tesseract === "undefined"){
    status.textContent = "A leitura de foto precisa de internet para carregar o leitor (OCR). Verifique a conexão ou lance o previsto manualmente.";
    return;
  }
  status.textContent = "Lendo a foto... isso pode levar alguns segundos.";
  try{
    const resultado = await Tesseract.recognize(arquivo, "por");
    const texto = (resultado && resultado.data && resultado.data.text) || "";
    status.textContent = "Foto lida. Confira os valores abaixo antes de aplicar.";
    mostrarRevisao(parsePlanejamentoText(texto));
  }catch(err){
    status.textContent = "Não consegui ler essa foto. Tente outra foto mais nítida/reta ou lance o previsto manualmente.";
  }
}

/* ---------- Finalizar ---------- */
function pendencias(c){
  const lista = [];
  const t = totais(c);
  if(t.falta > 0) lista.push("Faltam " + t.falta + " caixa(s) para completar o previsto.");
  if(!c.placa) lista.push("Placa do caminhão está vazia.");
  if(!c.motorista) lista.push("Nome do motorista está vazio.");
  PESOS_VARIAVEIS_ORDENADOS.forEach(p => {
    const prev = Number(c.previsto[p.catalogo]||0);
    const pesadas = (c.pesos[p.nome]||[]).length;
    if(prev > 0 && pesadas < prev)
      lista.push(p.nome + ": " + pesadas + " de " + prev + " caixa(s) com peso registrado.");
  });
  return lista;
}
function finalizarCarga(c, confirmar){
  if(!c || c.status === "finalizada") return false;
  const pend = pendencias(c);
  if(confirmar !== false){
    const msg = pend.length
      ? "Finalizar a " + c.rotulo + " mesmo com pendências?\n\n• " + pend.join("\n• ")
      : "Finalizar a " + c.rotulo + "? O relatório em Excel será gerado.";
    if(!confirm(msg)) return false;
  }
  c.status = "finalizada"; c.finalizadaEm = agoraISO(); c.atualizadoEm = agoraISO();
  salvar();
  return true;
}

/* ---------- Eventos ---------- */
function ligarEventos(){
  $("btn-tema").addEventListener("click", () => {
    const atual = document.documentElement.getAttribute("data-theme");
    estado.tema = atual === "dark" ? "light" : "dark";
    salvar(); aplicarTema();
  });
  const entrar = () => {
    const nome = $("input-nome").value.trim();
    if(!nome){ toast("Digite seu nome para entrar."); $("input-nome").focus(); return; }
    estado.responsavel = nome; salvar(); render(); mostrarAba("carga");
    toast("Olá, " + nome + "! Nome salvo neste aparelho.");
  };
  $("btn-entrar").addEventListener("click", entrar);
  $("input-nome").addEventListener("keydown", e => { if(e.key === "Enter") entrar(); });
  $("btn-trocar-responsavel").addEventListener("click", () => {
    estado.responsavel = ""; salvar(); render();
    $("input-nome").value = ""; $("input-nome").focus();
  });
  document.querySelectorAll("#nav-abas button").forEach(b =>
    b.addEventListener("click", () => mostrarAba(b.dataset.aba)));
  $("btn-nova-carga").addEventListener("click", () => {
    const numero = estado.cargas.length + 1;
    const c = novaCarga({rotulo:"Carga " + numero, numero, ordem:1});
    estado.cargas.push(c); estado.selecionadaId = c.id; salvar(); render(); mostrarAba("carga");
    toast("Nova carga criada. Informe placa e motorista.");
  });
  $("btn-foto-inicio").addEventListener("click", () => { mostrarAba("foto"); $("input-planejamento").click(); });
  [["input-placa","placa"],["input-motorista","motorista"],["input-destino","destino"]].forEach(([id,campo])=>{
    $(id).addEventListener("input", e => {
      const c = cargaSelecionada(); if(!c) return;
      c[campo] = campo === "placa" ? e.target.value.toUpperCase() : e.target.value;
      if(campo === "placa") e.target.value = c[campo];
      c.atualizadoEm = agoraISO(); salvar();
      renderRelatorio(c);
    });
    $(id).addEventListener("change", render);
  });
  $("btn-finalizar").addEventListener("click", async () => {
    const c = cargaSelecionada();
    if(bloqueio(c)){ toast("Complete ou finalize a carga anterior primeiro."); return; }
    if(!finalizarCarga(c, true)) return;
    render();
    try{ await baixarExcel(c); toast("Carga finalizada! Relatório Excel baixado."); }
    catch(err){ toast("Carga finalizada. " + err.message); }
    mostrarAba("relatorio");
  });
  $("btn-excluir-carga").addEventListener("click", () => {
    const c = cargaSelecionada();
    if(!c) return;
    const rotulo = c.rotulo;
    if(!excluirCarga(c.id, true)) return;
    render(); mostrarAba("carga"); toast(rotulo + " excluída deste aparelho.");
  });
  $("busca-produto").addEventListener("input", render);
  $("check-so-previstos").addEventListener("change", render);
  $("input-foto").addEventListener("change", e => {
    if(e.target.files && e.target.files[0]) lerArquivoPlanejamento(e.target.files[0]);
    e.target.value = "";
  });
  $("input-planejamento").addEventListener("change", e => {
    if(e.target.files && e.target.files[0]) lerArquivoPlanejamento(e.target.files[0]);
    e.target.value = "";
  });
  $("btn-ler-texto").addEventListener("click", () => {
    mostrarRevisao(parsePlanejamentoText($("texto-planejamento").value));
  });
  const manual = $("manual-produto");
  manual.innerHTML = PRODUTOS_ORDENADOS.map(p => '<option value="' + esc(p) + '">' + esc(p) + "</option>").join("");
  $("btn-manual-previsto").addEventListener("click", () => {
    const c = cargaSelecionada();
    if(!podeLancar(c)){ toast("Esta carga está bloqueada ou finalizada."); return; }
    const qtd = Math.max(0, Math.floor(Number($("manual-qtd").value)||0));
    c.previsto[manual.value] = qtd;
    c.atualizadoEm = agoraISO(); salvar(); render(); mostrarAba("foto");
    toast("Previsto de " + manual.value + " definido para " + qtd + " cx nesta carga.");
  });
  $("btn-incidente").addEventListener("click", () => {
    const c = cargaSelecionada();
    if(!podeLancar(c)){ toast("Esta carga está bloqueada ou finalizada."); return; }
    const descricao = $("inc-descricao").value.trim();
    if(!descricao && !$("inc-perdas").value.trim()){ toast("Descreva o incidente ou as perdas."); return; }
    c.incidentes.push({
      id:novoId(), em:agoraISO(),
      hora:$("inc-hora").value || new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),
      responsavel:$("inc-responsavel").value.trim() || estado.responsavel,
      perdas:$("inc-perdas").value.trim(), setor:$("inc-setor").value.trim(), descricao
    });
    c.atualizadoEm = agoraISO(); salvar();
    $("inc-descricao").value = ""; $("inc-perdas").value = "";
    render(); mostrarAba("incidentes"); toast("Incidente registrado nesta carga.");
  });
  $("btn-baixar-excel").addEventListener("click", async () => {
    if(!cargaSelecionada()){ $("relatorio-status").textContent = "Nenhuma carga selecionada para gerar o relatório."; return; }
    try{
      const arq = await baixarExcel(cargaSelecionada());
      $("relatorio-status").textContent = arq.estilizado
        ? "Excel profissional baixado. Anexe o arquivo no WhatsApp/e-mail."
        : "Excel baixado sem os estilos (biblioteca de estilos não carregou). Anexe o arquivo no WhatsApp/e-mail.";
    }
    catch(err){ $("relatorio-status").textContent = err.message; }
  });
  $("btn-compartilhar").addEventListener("click", async () => {
    const c = cargaSelecionada();
    if(!c){ $("relatorio-status").textContent = "Nenhuma carga selecionada para compartilhar."; return; }
    try{
      const gerado = await gerarArquivoExcel(c);
      const arquivo = new File([gerado.dados], gerado.nome,
        {type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
      if(navigator.canShare && navigator.canShare({files:[arquivo]})){
        await navigator.share({files:[arquivo], title:"Relatório de Carga", text:resumoTexto(c)});
      } else {
        await baixarExcel(c);
        $("relatorio-status").textContent = "Compartilhamento de arquivo não disponível neste aparelho; Excel baixado para anexar manualmente.";
      }
    }catch(err){
      if(err && err.name === "AbortError") return;
      $("relatorio-status").textContent = err.message || "Não foi possível compartilhar.";
    }
  });
  $("btn-backup").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(estado,null,2)], {type:"application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "backup-controle-cargas.json";
    a.click(); setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
    toast("Backup exportado. Guarde esse arquivo.");
  });
  $("input-restaurar").addEventListener("change", e => {
    const arquivo = e.target.files && e.target.files[0];
    if(!arquivo) return;
    arquivo.text().then(texto => {
      const dados = JSON.parse(texto);
      if(!dados || !Array.isArray(dados.cargas)) throw new Error("arquivo inválido");
      if(!confirm("Restaurar o backup? Os dados atuais deste aparelho serão substituídos.")) return;
      estado = Object.assign(estadoPadrao(), dados);
      estado.cargas.forEach(normalizarCarga);
      salvar(); render(); mostrarAba("relatorio"); toast("Backup restaurado.");
    }).catch(()=>toast("Não consegui restaurar: arquivo de backup inválido."));
    e.target.value = "";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if(estado.responsavel) $("input-nome").value = estado.responsavel;
  ligarEventos();
  render();
});

/* Exposto para testes locais automatizados. */
window.__controleCargas = {
  PRODUTOS, PRODUTOS_ORDENADOS, PESOS_VARIAVEIS, PESOS_VARIAVEIS_ORDENADOS,
  GRUPOS_PRODUTOS, grupoProduto, compararProdutos, ordenarProdutos,
  parsePlanejamentoText, parsePlanejamentoRows,
  parsePlanejamentoWorkbook, lerArquivoExcel, lerArquivoPdf, lerArquivoPlanejamento,
  criarCargasDoPlanejamento, gerarRelatorioExcelJS, gerarArquivoExcel, baixarExcel,
  adicionarPeso, removerPeso, dadosExcel, resumoTexto, finalizarCarga, pendencias,
  bloqueio, cargaCompleta, totais, novaCarga, excluirCarga, resumoExclusao,
  get estado(){ return estado; },
  set estado(v){ estado = v; },
  salvar, render, mostrarAba, mostrarRevisao
};
