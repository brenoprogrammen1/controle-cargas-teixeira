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
  if(isNaN(d.getTime())) return "";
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
    return sanearEstado(JSON.parse(bruto));
  }catch(err){ return estadoPadrao(); }
}
function salvar(){ try{ localStorage.setItem(CHAVE, JSON.stringify(estado)); }catch(err){} }
/* Saneamento do estado (localStorage antigo/parcial ou backup restaurado):
   um item corrompido nunca apaga o restante nem trava o render. Quantidades
   viram inteiros finitos >= 0, ids duplicados/inseguros são regenerados,
   arrays/objetos são conferidos e textos viram string. */
function textoSeguro(v){ return v == null ? "" : String(v); }
function qtdSegura(v){
  const n = Math.floor(Number(v));
  return isFinite(n) && n > 0 ? Math.min(n, 1000000) : 0;
}
function mapaQtdSeguro(mapa){
  const saida = {};
  if(mapa && typeof mapa === "object" && !Array.isArray(mapa)){
    Object.entries(mapa).forEach(([produto, qtd]) => {
      const q = qtdSegura(qtd);
      if(q > 0) saida[String(produto)] = q;
    });
  }
  return saida;
}
function dataSegura(v, padrao){
  const d = v ? new Date(v) : null;
  return d && !isNaN(d.getTime()) ? d.toISOString() : (padrao || agoraISO());
}
function normalizarCarga(c){
  if(!c || typeof c !== "object" || Array.isArray(c)) return null;
  c.id = textoSeguro(c.id);
  if(!/^[A-Za-z0-9_-]{1,64}$/.test(c.id)) c.id = novoId();
  c.grupoId = textoSeguro(c.grupoId);
  if(!/^[A-Za-z0-9_-]{1,64}$/.test(c.grupoId)) c.grupoId = c.id;
  const numero = Math.floor(Number(c.numero));
  c.numero = isFinite(numero) && numero > 0 ? numero : 1;
  const ordem = Math.floor(Number(c.ordem));
  c.ordem = isFinite(ordem) && ordem > 0 ? ordem : c.numero;
  c.rotulo = textoSeguro(c.rotulo).trim() || ("Carga " + c.numero);
  c.placa = textoSeguro(c.placa); c.motorista = textoSeguro(c.motorista);
  c.destino = textoSeguro(c.destino); c.responsavel = textoSeguro(c.responsavel);
  c.criadoEm = dataSegura(c.criadoEm);
  c.atualizadoEm = dataSegura(c.atualizadoEm, c.criadoEm);
  c.finalizadaEm = c.finalizadaEm ? dataSegura(c.finalizadaEm, null) : null;
  c.status = textoSeguro(c.status).trim().toLowerCase() === "finalizada" ? "finalizada" : "aberta";
  if(c.status !== "finalizada") c.finalizadaEm = null;
  c.previsto = mapaQtdSeguro(c.previsto);
  c.carregado = mapaQtdSeguro(c.carregado);
  const pesos = {};
  if(c.pesos && typeof c.pesos === "object" && !Array.isArray(c.pesos)){
    Object.entries(c.pesos).forEach(([nome, lista]) => {
      if(!Array.isArray(lista)) return;
      pesos[String(nome)] = lista
        .filter(r => r && typeof r === "object" && Number(r.peso) > 0 && isFinite(Number(r.peso)))
        .map(r => ({ peso: Number(r.peso), em: dataSegura(r.em, c.criadoEm),
                     responsavel: textoSeguro(r.responsavel),
                     ...(r.corrigidoEm ? { corrigidoEm: dataSegura(r.corrigidoEm, null) } : {}) }));
    });
  }
  c.pesos = pesos;
  if(!c._pesosTocados || typeof c._pesosTocados !== "object" || Array.isArray(c._pesosTocados))
    c._pesosTocados = {};
  c.incidentes = (Array.isArray(c.incidentes) ? c.incidentes : [])
    .filter(i => i && typeof i === "object" && !Array.isArray(i))
    .map(i => ({ id: /^[A-Za-z0-9_-]{1,64}$/.test(textoSeguro(i.id)) ? textoSeguro(i.id) : novoId(),
      em: dataSegura(i.em, c.criadoEm), hora: textoSeguro(i.hora),
      responsavel: textoSeguro(i.responsavel), perdas: textoSeguro(i.perdas),
      setor: textoSeguro(i.setor), descricao: textoSeguro(i.descricao) }));
  sincronizarPesos(c);
  return c;
}
function sanearEstado(e){
  const base = estadoPadrao();
  if(!e || typeof e !== "object" || Array.isArray(e)) return base;
  base.responsavel = typeof e.responsavel === "string" ? e.responsavel.trim() : "";
  base.tema = e.tema === "dark" || e.tema === "light" ? e.tema : "";
  const vistas = new Set();
  base.cargas = (Array.isArray(e.cargas) ? e.cargas : [])
    .map(normalizarCarga).filter(Boolean)
    .map(c => { if(vistas.has(c.id)) c.id = novoId(); vistas.add(c.id); return c; });
  /* Ordem duplicada/inválida dentro do grupo furaria a sequência:
     reordena 1..N mantendo a ordem atual (ordem, depois criação). */
  const grupos = {};
  base.cargas.forEach(c => { (grupos[c.grupoId] = grupos[c.grupoId] || []).push(c); });
  Object.values(grupos).forEach(lista => {
    const ordens = lista.map(c => c.ordem);
    if(new Set(ordens).size !== ordens.length){
      lista.slice().sort((a,b) => a.ordem - b.ordem ||
        String(a.criadoEm).localeCompare(String(b.criadoEm)))
        .forEach((c,i) => { c.ordem = i + 1; });
    }
  });
  base.selecionadaId = base.cargas.some(c => c.id === e.selecionadaId)
    ? e.selecionadaId : (base.cargas[0] ? base.cargas[0].id : null);
  return base;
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
  let previsto=0, carregado=0, falta=0;
  const produtos = new Set([...Object.keys(c.previsto), ...Object.keys(c.carregado)]);
  produtos.forEach(p => {
    const prev = Number(c.previsto[p]||0), carr = Number(c.carregado[p]||0);
    previsto += prev; carregado += carr;
    /* Falta é por produto: excesso num produto não compensa falta em outro. */
    falta += Math.max(0, prev - carr);
  });
  return { previsto, carregado, falta };
}
function cargaCompleta(c){
  const t = totais(c);
  if(c.status === "finalizada") return true;
  if(t.previsto <= 0) return false;
  return Object.keys(c.previsto).filter(p => PRODUTOS.includes(p)).every(p => {
    const variavel = VARIAVEL_POR_CATALOGO[p];
    /* Peso variável só completa com peso registrado caixa a caixa. */
    if(variavel) return (c.pesos[variavel.nome]||[]).length >= Number(c.previsto[p]||0);
    return Number(c.carregado[p]||0) >= Number(c.previsto[p]||0);
  });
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
/* Teto de sanidade: nenhuma caixa dos pesos variáveis passa perto disso;
   barra o clássico 13250 (vírgula esquecida) que estragaria o relatório. */
const PESO_MAXIMO_CAIXA_KG = 100;
function pesoValido(pesoKg){
  const peso = Number(String(pesoKg).trim().replace(/\s/g,"").replace(",","."));
  return peso > 0 && peso <= PESO_MAXIMO_CAIXA_KG ? peso : null;
}
function adicionarPeso(carga, produtoVariavel, pesoKg){
  const peso = pesoValido(pesoKg);
  if(!carga || !produtoVariavel || peso === null) return null;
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
/* ---------- Banco de dados SQL de produtos (código -> nome) ----------
   Pedido do Brenno: na importação, o app lê o CÓDIGO da linha e consulta o
   banco (SELECT nome FROM produtos WHERE codigo = ?); o nome lido pelo
   OCR/planilha NÃO identifica o produto quando há código — é ele que entra
   em confusão. Só entram itens com quantidade pedida > 0 por carga.
   No GitHub Pages (estático, sem servidor) o SQLite roda no navegador via
   sql.js/WASM (CDN com SRI). Se o CDN falhar, a consulta cai para a mesma
   base embutida abaixo: resultado idêntico para a equipe, e o status na aba
   Foto/Falta avisa qual base está ativa. A mesma base está versionada em
   produtos.sql no repositório. Produto sem código conhecido fica com
   codigo null e continua casando pelo nome, com as travas de variante. */
const MARCADOR_BANCO_SQL = "banco-sql-produtos-alias-2026-12-22";
/* [codigo|null, nome no catálogo, grupo] — ordem do catálogo de 68. */
const PRODUTOS_SQL_SEED = [
  ["990004", "Q. R. TRAD TEIXEIRA 10X100G T", "ralados"],
  ["990005", "Q. R. TRAD TEIXEIRA 100X100G T", "ralados"],
  ["990006", "Q. R. TRAD TEIXEIRA 100X100G S", "ralados"],
  ["990022", "Q. R. TRAD TEIXEIRA 25X40G T", "ralados"],
  ["990023", "Q. R. TRAD TEIXEIRA 250X40G T", "ralados"],
  ["990024", "Q. R. TRAD TEIXEIRA 250X40G S", "ralados"],
  ["990025", "Q. R. TRAD TEIXEIRA 10X100G T P80G L100G", "ralados"],
  ["990026", "Q.R. TRAD TEIXEIRA 100X100G T P80G L100G", "ralados"],
  ["990027", "Q.R. TRAD TEIXEIRA 100X100G S P80G L100G", "ralados"],
  ["990019", "Q. R. TRAD. TEIXEIRA SACHET 125X8G S", "ralados"],
  ["990021", "Q. R. TRAD. TEIXEIRA 12X10X8G (PACK)", "ralados"],
  ["990010", "Q. R. GRANEL FINO INDUSTRIAL TEIX 25KG", "ralados"],
  ["990007", "Q. R. GRANEL FINO TEIXEIRA 10X1KG", "ralados"],
  ["991020", "Q. R. PREMIUM TEIXEIRA 25X40G T", "ralados"],
  ["991021", "Q. R. PREMIUM TEIXEIRA 250X40G T", "ralados"],
  ["991022", "Q. R. PREMIUM TEIXEIRA 250X40G S", "ralados"],
  ["991002", "Q. R. PREM TEIXEIRA SACHET 100X10G CX", "ralados"],
  ["991101", "Q. R. PREM POTE TEIXEIRA 15X100G", "ralados"],
  ["991102", "Q. R. PREM POTE TEIXEIRA 60X100G", "ralados"],
  ["991017", "Q. R. GROSSO TEIXEIRA 25X40G T", "ralados"],
  ["991018", "Q. R. GROSSO TEIXEIRA 250X40G T", "ralados"],
  ["991019", "Q. R. GROSSO TEIXEIRA 250X40G S", "ralados"],
  ["991023", "Q. R. GROSSO MERCADAO 25X40G", "ralados"],
  ["990058", "Q. R. MESTRE CUCA 25X40G T", "ralados"],
  ["990059", "Q. R. MESTRE CUCA 250X40G T", "ralados"],
  ["990060", "Q. R. MESTRE CUCA 250X40G S", "ralados"],
  ["991300", "Q.R. BX TEOR GORDURA TEIXEIRA 25X40G T", "ralados"],
  ["991301", "Q.R. BX TEOR GORDURA TEIXEIRA 250X40G T", "ralados"],
  ["991302", "Q.R. BX TEOR GORDURA TEIXEIRA 250X40G S", "ralados"],
  ["992000", "PETISCO DE QUEIJO TEIXEIRA 40G", "embalados"],
  ["994010", "MANTEIGA TEIXEIRA 24X200G C/ SAL", "manteigas"],
  ["994009", "MANTEIGA TEIXEIRA 12X500G C/ SAL", "manteigas"],
  ["994017", "MANTEIGA BLOCO TEIXEIRA 5KG C/ SAL", "manteigas"],
  ["996004", "MANTEIGA TABLETE TEIXEIRA 24X200G C/ SAL", "manteigas"],
  ["994020", "MANTEIGA TEIXEIRA S/ SAL 24X200G PT", "manteigas"],
  ["994019", "MANTEIGA TEIXEIRA S/ SAL 12X500G PT", "manteigas"],
  [null, "MANTEIGA BLOCO TEIXEIRA 10KG C/ SAL", "manteigas"],
  ["994018", "MANTEIGA BLOCO TEIXEIRA 5KG S/ SAL", "manteigas"],
  ["996005", "MANTEIGA TABLETE TEIXEIRA 24X200G S/ SAL", "manteigas"],
  ["994027", "MANTEIGA CREMOSA TEIXEIRA 24X200G C/ SAL", "manteigas"],
  ["994026", "MANTEIGA CREMOSA TEIXEIRA 12X500G C/ SAL", "manteigas"],
  ["994023", "MANTEMIX MESTRE CUCA 24X200G C/ SAL", "manteigas"],
  [null, "MANTEIGA BLOCO TEIXEIRA 10KG S/ SAL", "manteigas"],
  ["994024", "MANTEMIX MESTRE CUCA 12X500G C/ SAL", "manteigas"],
  ["995000", "MANTEIGA ZERO/L. TEIXEIRA 24X200G C/ SAL", "manteigas"],
  ["991601", "QUEIJO MINAS 24 PÇ", "embalados"],
  ["991600", "QUEIJO MINAS 12 PÇ", "embalados"],
  ["991403", "Q PARMESAO FORMA 5KG TEIXEIRA", "embalados"],
  ["991414", "Q MONTANHES FORMA 5KG TEIXEIRA", "embalados"],
  ["991415", "Q MONTANHES CUNHA 350G TEIXEIRA", "embalados"],
  ["990061", "Q MONTANHES FORMA 5KG MESTRE CUCA", "embalados"],
  ["990062", "Q MONTANHES CUNHA 350G MESTRE CUCA", "embalados"],
  [null, "Q. PARMESÃO FORMA TEIXEIRA", "embalados"],
  ["991701", "Q PROOSDIJ FORMA 5KG RESERVA", "embalados"],
  [null, "Q. PARMESÃO CUNHA TEIXEIRA", "embalados"],
  ["991703", "Q PARMESAO FORMA 5KG RESERVA", "embalados"],
  [null, "Q. MONTANHES FORMA TEIXEIRA", "embalados"],
  ["991801", "RICOTA FRESCA 400G TEIXEIRA - (CX C/28 UNID)", "embalados"],
  [null, "Q. MONTANHES CUNHA TEIXEIRA", "embalados"],
  ["991802", "RICOTA FRESCA 400G TEIXEIRA - (CX C/12 UNID)", "embalados"],
  [null, "Q. TROPICAL FORMA MESTRE CUCA", "embalados"],
  ["991700", "Q PROOSDIJ CUNHA 180G RESERVA", "embalados"],
  [null, "Q. TROPICAL CUNHA MESTRE CUCA", "embalados"],
  ["991413", "Q PARMESAO CUNHA 180G TEIXEIRA", "embalados"],
  [null, "Q. PARMESÃO PREMIUM FORMA TEIXEIRA", "embalados"],
  ["991702", "Q PARMESAO CUNHA 180G RESERVA", "embalados"],
  [null, "Q. PARMESÃO PREMIUM CUNHA TEIXEIRA", "embalados"],
  ["991900", "Q COALHO ESPETO 7X300G TEIXEIRA", "embalados"]
];
const CODIGO_PARA_CATALOGO = {};
PRODUTOS_SQL_SEED.forEach(([codigo, nome]) => {
  if(codigo) CODIGO_PARA_CATALOGO[codigo] = nome;
});
/* Alias confirmados pelo Brenno em 2026-12-22: as entradas sem peso são o
   MESMO produto físico das entradas com código/peso. As entradas antigas
   continuam no catálogo (contagens já lançadas nelas são preservadas), mas
   importação/busca/lançamento novo resolvem sempre para o canônico, para
   não dividir a contagem do mesmo físico em duas entradas. */
const PRODUTOS_ALIAS = [
  ["Q. PARMESÃO FORMA TEIXEIRA", "991403", "Q PARMESAO FORMA 5KG TEIXEIRA"],
  ["Q. PARMESÃO CUNHA TEIXEIRA", "991413", "Q PARMESAO CUNHA 180G TEIXEIRA"],
  ["Q. MONTANHES FORMA TEIXEIRA", "991414", "Q MONTANHES FORMA 5KG TEIXEIRA"],
  ["Q. MONTANHES CUNHA TEIXEIRA", "991415", "Q MONTANHES CUNHA 350G TEIXEIRA"]
];
const ALIAS_POR_NOME = {};
const ALIAS_POR_CANONICO = {};
PRODUTOS_ALIAS.forEach(([alias, codigo, canonico]) => {
  ALIAS_POR_NOME[normalizar(alias)] = { alias, codigo, canonico };
  (ALIAS_POR_CANONICO[canonico] = ALIAS_POR_CANONICO[canonico] || []).push(alias);
});
function produtoCanonico(nome){
  const reg = ALIAS_POR_NOME[normalizar(nome)];
  return reg ? reg.canonico : nome;
}
function codigoDoProduto(nome){
  const canonico = produtoCanonico(nome);
  const reg = PRODUTOS_SQL_SEED.find(r => r[1] === canonico);
  return reg ? reg[0] : null;
}
const CONSULTA_SQL_PRODUTO = "SELECT nome, grupo FROM produtos WHERE codigo = ?";
const CONSULTA_SQL_ALIAS =
  "SELECT p.nome AS nome, p.grupo AS grupo, a.codigo AS codigo " +
  "FROM produtos_alias a JOIN produtos p ON p.codigo = a.codigo " +
  "WHERE a.nome_alias = ?";
let bancoSqlProdutos = null;      // instância SQLite (sql.js) quando pronta
let estadoBancoSql = "embutido";  // embutido | carregando | sql | fallback
let promessaBancoSql = null;
function consultarProdutoPorCodigo(codigo){
  if(codigo == null || String(codigo).trim() === "") return null;
  const cod = String(codigo).trim();
  if(bancoSqlProdutos){
    try{
      const stmt = bancoSqlProdutos.prepare(CONSULTA_SQL_PRODUTO);
      try{
        stmt.bind([cod]);
        if(stmt.step()){
          const linha = stmt.getAsObject();
          return { codigo: cod, nome: linha.nome, grupo: linha.grupo };
        }
        return null;
      }finally{ stmt.free(); }
    }catch(err){ /* cai para a base embutida, mesmo resultado */ }
  }
  const reg = PRODUTOS_SQL_SEED.find(r => r[0] === cod);
  return reg ? { codigo: reg[0], nome: reg[1], grupo: reg[2] } : null;
}
function consultarProdutoPorNome(nome){
  const reg = ALIAS_POR_NOME[normalizar(nome)];
  if(!reg) return null;
  if(bancoSqlProdutos){
    try{
      const stmt = bancoSqlProdutos.prepare(CONSULTA_SQL_ALIAS);
      try{
        stmt.bind([reg.alias]);
        if(stmt.step()){
          const linha = stmt.getAsObject();
          return { codigo: linha.codigo, nome: linha.nome, grupo: linha.grupo, alias: reg.alias };
        }
      }finally{ stmt.free(); }
    }catch(err){ /* cai para a base embutida, mesmo resultado */ }
  }
  const canonico = consultarProdutoPorCodigo(reg.codigo);
  return canonico ? { ...canonico, alias: reg.alias } : null;
}
function atualizarStatusBancoSql(){
  const el = typeof document !== "undefined" &&
    document.getElementById("banco-produtos-status");
  if(!el) return;
  const comCodigo = PRODUTOS_SQL_SEED.filter(r => r[0]).length + PRODUTOS_ALIAS.length;
  el.textContent = estadoBancoSql === "sql"
    ? "Banco de produtos SQL ativo (SQLite no aparelho): " + comCodigo +
      " de " + PRODUTOS.length + " produtos com código ligado. Na importação, o código manda e o nome lido é ignorado."
    : estadoBancoSql === "fallback"
      ? "Banco de produtos embutido ativo (o SQLite não carregou — sem internet?): " +
        comCodigo + " de " + PRODUTOS.length + " produtos com código ligado, consulta pelo código igual."
      : "Banco de produtos: " + comCodigo +
        " de " + PRODUTOS.length + " produtos com código ligado. Na importação, o código manda e o nome lido é ignorado.";
}
function inicializarBancoSqlProdutos(){
  if(promessaBancoSql) return promessaBancoSql;
  estadoBancoSql = "carregando";
  promessaBancoSql = (async () => {
    try{
      if(typeof initSqlJs === "undefined") await garantirBiblioteca("sqljs");
      if(typeof initSqlJs === "undefined") throw new Error("sql.js não carregou");
      const SQL = await initSqlJs({
        locateFile: arquivo =>
          "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/" + arquivo
      });
      const db = new SQL.Database();
      db.run("CREATE TABLE produtos (" +
        "codigo TEXT PRIMARY KEY, nome TEXT NOT NULL, " +
        "grupo TEXT NOT NULL, ordem INTEGER NOT NULL)");
      db.run("CREATE TABLE produtos_alias (" +
        "nome_alias TEXT PRIMARY KEY, codigo TEXT NOT NULL, " +
        "nome_canonico TEXT NOT NULL)");
      const insertAlias = db.prepare(
        "INSERT INTO produtos_alias (nome_alias, codigo, nome_canonico) VALUES (?, ?, ?)");
      try{
        PRODUTOS_ALIAS.forEach(([alias, codigo, canonico]) =>
          insertAlias.run([alias, codigo, canonico]));
      }finally{ insertAlias.free(); }
      const insert = db.prepare(
        "INSERT INTO produtos (codigo, nome, grupo, ordem) VALUES (?, ?, ?, ?)");
      try{
        PRODUTOS_SQL_SEED.forEach(([codigo, nome, grupo], i) =>
          insert.run([codigo, nome, grupo, i + 1]));
      }finally{ insert.free(); }
      bancoSqlProdutos = db;
      estadoBancoSql = "sql";
    }catch(err){
      bancoSqlProdutos = null;
      estadoBancoSql = "fallback";
    }
    atualizarStatusBancoSql();
    return estadoBancoSql;
  })();
  return promessaBancoSql;
}
/* Antes de importar, dá uma chance curta ao SQLite subir; se não subir, a
   consulta usa a base embutida (mesmo resultado, sem travar a importação). */
async function aguardarBancoSqlProdutos(ms){
  try{
    await Promise.race([
      inicializarBancoSqlProdutos(),
      new Promise(resolve => setTimeout(resolve, ms || 4000))
    ]);
  }catch(err){}
  return estadoBancoSql;
}
/* Marcador da leitura reforçada do planejamento (foto/PDF/Excel). */
const MARCADOR_IMPORTACAO = "importacao-planejamento-v2-2026-12-21";

/* Código 99xxxx com confusões típicas de OCR (O/0, l/1, S/5, B/8, Z/2, G/Q/9),
   inclusive colado no nome ("990022Q. R. ...") ou partido ("990 022"). */
function extrairCodigo(texto){
  const t = String(texto||"").toUpperCase();
  let m = t.match(/(?:^|[^0-9A-Z])([9GQ][9GQ][0-9OIL|SBZ]{4})(?![0-9])/);
  if(!m){
    const partido = t.match(/(?:^|[^0-9])(99\d)\s(\d{3})(?![0-9])/);
    if(partido) return partido[1] + partido[2];
    return "";
  }
  const corrigido = m[1].replace(/[GQ]/g,"9").replace(/O/g,"0")
    .replace(/[IL|]/g,"1").replace(/S/g,"5").replace(/B/g,"8").replace(/Z/g,"2");
  return /^\d{6}$/.test(corrigido) ? corrigido : "";
}

/* Tokens canônicos do nome do produto: traduz o vocabulário do planejamento
   para o do catálogo (TIRA=T, SOLTO=S, COM/SEM SAL, C/S, PREM=PREMIUM,
   24X180G -> 180, 3X5KG -> FORMA 5KG) e descarta ruído (TEIXEIRA, PT, CX, UN).
   Variantes (T/S, sal, tamanho, marca, tipo) continuam distinguíveis. */
function tokensProduto(texto){
  let norm = normalizar(texto);
  norm = norm.replace(/\bCOM SAL\b/g,"CSAL").replace(/\bSEM SAL\b/g,"SSAL")
    .replace(/\bC SAL\b/g,"CSAL").replace(/\bS SAL\b/g,"SSAL")
    .replace(/\bC S\b/g,"CSAL");
  const tokens = new Set();
  norm.split(" ").filter(Boolean).forEach(bruto => {
    let t = bruto;
    if(t === "TEIX" || t === "TE") t = "TEIXEIRA";
    if(["PT","CX","UN","UNID","PC","Q","QUEIJO","PADRAO","C"].includes(t)) return;
    if(t === "TIRA") t = "T";
    else if(t === "SOLTO") t = "S";
    else if(t === "PREM") t = "PREMIUM";
    const dim = t.match(/^(\d+(?:X\d+)+)(KG|G)?$/);
    if(dim){
      const partes = dim[1].split("X");
      tokens.add(dim[1] + (dim[2] === "KG" ? "KG" : ""));
      tokens.add(partes[partes.length-1] + (dim[2] === "KG" ? "KG" : ""));
      if(dim[2] === "KG") tokens.add("FORMA");
      return;
    }
    const peso = t.match(/^(\d+)(KG|G)$/);
    if(peso){
      tokens.add(peso[1] + (peso[2] === "KG" ? "KG" : ""));
      if(peso[2] === "KG") tokens.add("FORMA");
      return;
    }
    if(t.length === 1 && t !== "T" && t !== "S" && t !== "R") return;
    tokens.add(t);
  });
  return tokens;
}
const TOKENS_CATALOGO = {};
PRODUTOS.forEach(p => { TOKENS_CATALOGO[p] = tokensProduto(p); });
/* Palavras que definem a variante: se um lado tem e o outro não (ou tem a
   oposta), não é o mesmo produto — melhor ir para "não reconhecidos". */
const TOKENS_VARIANTE = ["CREMOSA","TABLETE","BLOCO","ZERO","POTE","SACHET","GRANEL",
  "PACK","ESPETO","INDUSTRIAL","MANTEMIX","TRAD","PREMIUM","GROSSO","FINO",
  "MERCADAO","RESERVA"];
/* Tipo do queijo é identidade: PARMESAO nunca vira MONTANHES e vice-versa. */
const TOKENS_TIPO = ["PARMESAO","MONTANHES","PROOSDIJ","TROPICAL","COALHO","RICOTA","MINAS"];
function marcaProduto(tokens){
  if(tokens.has("MESTRE")) return "MESTRE CUCA";
  if(tokens.has("TEIXEIRA")) return "TEIXEIRA";
  return null;
}
function gruposTamanho(tokens){
  const grupos = []; const usados = new Set();
  tokens.forEach(t => {
    if(/^\d+(?:X\d+)+(?:KG)?$/.test(t)){
      const partes = t.replace(/KG$/,"").split("X");
      const unidade = partes[partes.length-1] + (t.endsWith("KG") ? "KG" : "");
      grupos.push([t, unidade]); usados.add(t); usados.add(unidade);
    }
  });
  tokens.forEach(t => {
    if(/^\d+(?:KG)?$/.test(t) && !usados.has(t)) grupos.push([t]);
  });
  return grupos;
}
function casarPorNome(textoNome){
  const doAlias = consultarProdutoPorNome(textoNome);
  if(doAlias) return { produto: doAlias.nome, nota: 1, segunda: 0, candidato: doAlias.nome };
  const linha = tokensProduto(textoNome);
  if(!linha.size) return { produto:null, nota:0, segunda:0 };
  const tsLinha = linha.has("T") ? "T" : (linha.has("S") ? "S" : null);
  const salLinha = linha.has("CSAL") ? "CSAL" : (linha.has("SSAL") ? "SSAL" : null);
  const tamanhosLinha = gruposTamanho(linha);
  const marcaLinha = marcaProduto(linha);
  const candidatos = [];
  PRODUTOS.forEach(p => {
    if(ALIAS_POR_NOME[normalizar(p)]) return; /* alias resolve p/ canônico */
    const cat = TOKENS_CATALOGO[p];
    const tsCat = cat.has("T") ? "T" : (cat.has("S") ? "S" : null);
    if(tsLinha && tsCat !== tsLinha) return;
    const salCat = cat.has("CSAL") ? "CSAL" : (cat.has("SSAL") ? "SSAL" : null);
    if(salLinha && salCat !== salLinha) return;
    const marcaCat = marcaProduto(cat);
    if(marcaLinha && marcaCat && marcaCat !== marcaLinha) return;
    for(const v of TOKENS_VARIANTE){
      if(linha.has(v) !== cat.has(v)) return;
    }
    for(const tipo of TOKENS_TIPO){
      if(linha.has(tipo) && !cat.has(tipo)) return;
    }
    if(linha.has("CUNHA") && !cat.has("CUNHA")) return;
    if(linha.has("FORMA") && !cat.has("FORMA")) return;
    /* Tamanho informado na linha precisa existir no candidato
       (24X180 casa com 180; 18X280 não casa com 350 nem com "sem peso").
       Dimensão completa dos dois lados exige igualdade (25X40 ≠ 250X40). */
    const dimsCat = [...cat].filter(t => /^\d+(?:X\d+)+(?:KG)?$/.test(t));
    for(const grupo of tamanhosLinha){
      const dimLinha = grupo.find(t => t.includes("X"));
      if(dimLinha && dimsCat.length){
        if(!cat.has(dimLinha)) return;
      } else if(!grupo.some(t => cat.has(t))) return;
    }
    let acertos = 0;
    linha.forEach(t => { if(cat.has(t)) acertos++; });
    const nota = (2 * acertos) / (linha.size + cat.size);
    candidatos.push({ produto:p, nota, marca: marcaProduto(cat) });
  });
  candidatos.sort((a,b) => b.nota - a.nota);
  const melhor = candidatos[0] || null;
  const segundaNota = candidatos[1] ? candidatos[1].nota : 0;
  /* Sem marca na linha e dois candidatos viáveis de marcas diferentes
     (ex.: MONTANHES CUNHA 350G TEIXEIRA x MESTRE CUCA): não chuta. */
  const ambiguidadeMarca = !marcaLinha && melhor && candidatos.some(c =>
    c !== melhor && c.marca && melhor.marca && c.marca !== melhor.marca &&
    c.nota >= 0.6 && melhor.nota - c.nota < 0.2);
  /* Empate/ambiguidade entre variantes: não chuta, vai para conferência. */
  const aceito = melhor && !ambiguidadeMarca && melhor.nota >= 0.6 &&
    (melhor.nota - segundaNota >= 0.07 || melhor.nota >= 0.98);
  return { produto: aceito ? melhor.produto : null,
           nota: melhor ? melhor.nota : 0, segunda: segundaNota,
           candidato: melhor ? melhor.produto : null };
}
/* Remove código e a cauda numérica (FABRICA..FALTA) deixando só o nome. */
function nomeDaLinha(texto){
  let t = String(texto||"");
  const codigo = extrairCodigo(t);
  if(codigo) t = t.replace(/[9GQ][9GQ][0-9OIL|SBZ]{4}/i, " ");
  const tokens = t.split(/\s+/).filter(Boolean);
  while(tokens.length && tokenNumero(tokens[tokens.length-1]) !== null) tokens.pop();
  while(tokens.length && /^[|()[\]{};:,.-]+$/.test(tokens[tokens.length-1])) tokens.pop();
  return tokens.join(" ");
}
function casarProduto(textoLinha){
  const codigo = extrairCodigo(textoLinha);
  /* Código manda: consulta o banco SQL e ignora o nome lido. */
  const doBanco = codigo && consultarProdutoPorCodigo(codigo);
  if(doBanco) return doBanco.nome;
  const resultado = casarPorNome(nomeDaLinha(textoLinha));
  if(!resultado.produto) return null;
  /* Código presente mas fora do mapa (produto novo ou leitura errada):
     só aceita o nome se o casamento for quase exato. */
  if(codigo && resultado.nota < 0.85) return null;
  return resultado.produto;
}

/* ---------- Números tolerantes a OCR ---------- */
function tokenNumero(bruto){
  if(bruto == null) return null;
  let t = String(bruto).trim().replace(/^[|()[\]{};:,]+|[|()[\]{};:,]+$/g,"");
  if(!t) return null;
  let sinal = 1;
  const parenteses = t.match(/^\((-?\d[\d.]*)\)$/);
  if(parenteses){ sinal = -1; t = parenteses[1]; }
  t = t.replace(/^[—–−]/,"-");
  if(/^-?\d{1,3}(\.\d{3})+$/.test(t)) return sinal * Number(t.replace(/\./g,""));
  if(/^-?\d+$/.test(t)) return sinal * Number(t);
  /* Zero/um lidos como letra, só em token puramente numérico.
     O OCR real lê a coluna de zeros como "o" minúsculo. */
  if(/^-?[0-9OoIl|]+$/.test(t) && /[0-9Oo]/.test(t)){
    const convertido = t.replace(/[Oo]/g,"0").replace(/[Il|]/g,"1");
    if(/^-?\d+$/.test(convertido)) return sinal * Number(convertido);
  }
  /* Letra colada no número pela borda da célula ("a15", "a33" no OCR real).
     Dimensão do nome ("25X40", "L100G") não casa: tem X ou termina em letra. */
  const coladoLetra = t.match(/^[A-Za-z]{1,2}(\d{1,6})$/);
  if(coladoLetra) return sinal * Number(coladoLetra[1]);
  return null;
}
/* Extrai a sequência numérica do fim da linha (FABRICA ESTOQUE PEDIDOS... FALTA),
   tolerando separadores |, sinal separado "- 599", lixo no fim e número
   colado na última palavra do nome ("TIRA2415"). */
function extrairNumerosFinais(linha){
  const tokens = String(linha||"").trim().split(/\s+/).filter(Boolean);
  const finais = [];
  let i = tokens.length - 1;
  let lixoPulado = 0;
  while(i >= 0){
    const bruto = tokens[i];
    if(/^[|()[\]{};:,]+$/.test(bruto)){ i--; continue; }
    if(/^[—–−-]$/.test(bruto)){
      if(finais.length) finais[0] = -Math.abs(finais[0]);
      i--; continue;
    }
    if(/^[9GQ][9GQ][0-9OIL|SBZ]{4}$/i.test(bruto.replace(/^[|()[\]{};:,]+|[|()[\]{};:,]+$/g,"")))
      break; // código do produto, não quantidade
    const numero = tokenNumero(bruto);
    if(numero !== null){ finais.unshift(numero); i--; continue; }
    const colado = bruto.match(/^([A-Za-zÀ-ÿ.]{2,})(\d{1,6})$/);
    if(colado && finais.length && !/\d[Xx]\d/.test(bruto)){
      finais.unshift(Number(colado[2])); i--; continue;
    }
    /* Lixo curto do OCR entre/depois das colunas ("oa", "ag", "EE", "SC",
       "Beex" no fim): pula sem perder os números. Palavra longa ou dimensão
       do nome ("25X40G", "TEIXEIRA") encerra a cauda numérica. */
    const limpo = bruto.replace(/^[|()[\]{};:,]+|[|()[\]{};:,]+$/g,"");
    const ehLixoCurto = /^[A-Za-zÀ-ÿ]{1,3}$/.test(limpo);
    const ehLixoFinal = !finais.length && lixoPulado < 2 &&
      /^[A-Za-zÀ-ÿ]{1,5}$/.test(limpo);
    if((ehLixoCurto || ehLixoFinal) && lixoPulado < 6){
      lixoPulado++; i--; continue;
    }
    break;
  }
  return finais;
}
function corrigirPalavrasOCR(linha){
  return String(linha||"")
    .replace(/\bPED[IL1]DOS\b/gi,"PEDIDOS")
    .replace(/\bPEDIDOS\s+GARGA\b/gi,"PEDIDOS CARGA")
    .replace(/\bCAR6A\b/gi,"CARGA")
    .replace(/\bFABR[IL1]CA\b/gi,"FABRICA")
    .replace(/\bESTO[OQ]UE\b/gi,"ESTOQUE")
    .replace(/\bPRODUZ[IL1]R\b/gi,"PRODUZIR");
}
function detectarQtdCargas(texto, linhas){
  const norm = normalizar(corrigirPalavrasOCR(texto));
  const numeros = [...new Set(
    [...norm.matchAll(/PEDIDOS CARGA\s*(\d+)/g)].map(m => Number(m[1])))];
  /* Número lido no cabeçalho só vale se a sequência for quase contígua
     (1,2,4 = uma coluna não lida). "PEDIDOS CARGA 7" com 4 colunas é OCR
     errando o 4 — nunca inventa Carga 7. Quem manda é a contagem de
     colunas "PEDIDOS CARGA" do cabeçalho, numeradas pela ordem. */
  let qtd = 0;
  if(numeros.length){
    const maior = Math.max(...numeros);
    if(maior >= 1 && maior <= 9 && numeros.length >= maior - 1) qtd = maior;
    /* Dígitos contíguos parciais ("... CARGA 3 ... CARGA 4" com a 1ª
       coluna sem número lido): o maior dígito é o total de cargas,
       senão a última coluna some no alinhamento das linhas. */
    const contiguos = numeros.length >= 2 &&
      maior - Math.min(...numeros) === numeros.length - 1;
    if(contiguos && maior >= 2 && maior <= 9) qtd = Math.max(qtd, maior);
  }
  /* Cabeçalho em duas linhas: "PEDIDOS CARGA" repetido, número na linha de baixo.
     Conta repetições por linha (as tabelas empilhadas repetem o cabeçalho). */
  let mencoesMax = 0;
  (linhas || String(texto||"").split(/\r?\n/)).forEach(linha => {
    const normLinha = normalizar(corrigirPalavrasOCR(linha));
    const mencoes = (normLinha.match(/PEDIDOS CARGA/g) || []).length;
    mencoesMax = Math.max(mencoesMax, mencoes);
    if(mencoes >= 2) qtd = Math.max(qtd, mencoes);
    /* Cabeçalho garbled ("PEDIDOS" some, sobra "CARGA 1 ... CARGA 4"). */
    const cargas = (normLinha.match(/\bCARGA\b/g) || []).length;
    if(cargas >= 2 && /PEDIDOS|FABRICA|ESTOQUE|FALTA/.test(normLinha))
      qtd = Math.max(qtd, cargas);
  });
  /* Sem cabeçalho legível, infere pelo padrão das linhas de produto:
     FABRICA ESTOQUE PEDIDOS(1..N) FALTA => N = números - 3. */
  const contagens = {};
  (linhas || []).forEach(linha => {
    if(!extrairCodigo(linha) && !casarProduto(linha)) return;
    const n = extrairNumerosFinais(linha).length;
    if(n >= 5) contagens[n] = (contagens[n]||0) + 1;
  });
  const moda = Object.entries(contagens).sort((a,b)=>b[1]-a[1])[0];
  /* Com cabeçalho legível, a moda das linhas não inventa coluna a mais. */
  if(moda && moda[1] >= 3 && mencoesMax < 2)
    qtd = Math.max(qtd, Number(moda[0]) - 3);
  return Math.max(1, Math.min(9, qtd || 1));
}
/* Separa linhas que o OCR juntou (dois produtos na mesma linha) e junta
   continuação (nome numa linha, números na seguinte). */
function prepararLinhasTexto(texto){
  const brutas = String(texto||"").split(/\r?\n/).map(l => corrigirPalavrasOCR(l).trim()).filter(Boolean);
  const separadas = [];
  brutas.forEach(linha => {
    const codigos = [...linha.matchAll(/(?:^|\s)([9GQ][9GQ][0-9OIL|SBZ]{4})(?![0-9])/gi)];
    if(codigos.length > 1){
      let inicio = 0;
      codigos.forEach((m, idx) => {
        if(idx === 0) return;
        const corte = m.index + (linha[m.index] === " " ? 1 : 0);
        separadas.push(linha.slice(inicio, corte).trim());
        inicio = corte;
      });
      separadas.push(linha.slice(inicio).trim());
    } else separadas.push(linha);
  });
  const juntas = [];
  for(let i=0;i<separadas.length;i++){
    const linha = separadas[i];
    const proxima = separadas[i+1];
    if(proxima && extrairNumerosFinais(linha).length === 0 &&
       (extrairCodigo(linha) || casarProduto(linha)) &&
       extrairNumerosFinais(proxima).length >= 3 &&
       !extrairCodigo(proxima) && !casarProduto(proxima)){
      juntas.push(linha + " " + proxima); i++;
    } else juntas.push(linha);
  }
  return juntas;
}
function parsePlanejamentoText(texto, origem){
  const linhas = prepararLinhasTexto(texto);
  const qtdCargas = detectarQtdCargas(texto, linhas);
  const cargas = Array.from({length:qtdCargas}, (_,i)=>({ numero:i+1, itens:{} }));
  const naoReconhecidos = [];
  const avisos = [];
  let linhasCortadas = 0;
  const linhasVistas = new Set();
  linhas.forEach(linha => {
    const norm = normalizar(linha);
    if(/PEDIDOS CARGA|FALTA PRODUZIR|PLANEJAMENTO PRODUTIVO/.test(norm) && !extrairCodigo(linha)) return;
    if(/^(CODIGO|PRODUTO)\b/.test(norm) && !extrairCodigo(linha)) return;
    /* Linha de total nunca é produto, mesmo com código lido errado ao lado. */
    if(/\b(TOTAL|SUBTOTAL)\b/.test(nomeDaLinha(linha).toUpperCase())) return;
    let finais = extrairNumerosFinais(linha);
    /* Milhar partido ("1 234", PDF/OCR): junta o par que sobra para as
       colunas não desalinharem. */
    const esperadoBruto = 2 + qtdCargas + 1;
    while(finais.length > esperadoBruto){
      let juntou = false;
      for(let i = 0; i < finais.length - 1; i++){
        if(finais[i] > 0 && finais[i] < 100 && finais[i+1] >= 100 && finais[i+1] <= 999){
          finais.splice(i, 2, finais[i] * 1000 + finais[i+1]);
          juntou = true; break;
        }
      }
      if(!juntou) break;
    }
    const produto = casarProduto(linha);
    const codigo = extrairCodigo(linha);
    if(!produto && !codigo && finais.length < 2) return; // rodapé/texto solto
    const esperado = 2 + qtdCargas + 1; // FABRICA ESTOQUE PEDIDOS... FALTA
    let pedidos = null;
    if(finais.length >= esperado){
      pedidos = finais.slice(finais.length-esperado+2, finais.length-1);
    } else if(finais.length === esperado - 1){
      pedidos = finais.slice(2); // falta a coluna FALTA (linha cortada no fim)
    } else if(finais.length === qtdCargas && !codigo){
      pedidos = finais; // linha já só com pedidos (sem código/fábrica)
    } else if(finais.length > qtdCargas){
      pedidos = finais.slice(2, 2+qtdCargas); // cortada: primeiras cargas valem
    }
    const valores = {};
    (pedidos||[]).forEach((qtd, idx) => { if(qtd > 0) valores[idx+1] = qtd; });
    if(!produto){
      /* Texto solto sem código e sem quantidades não vira item. */
      if(!codigo && !Object.keys(valores).length) return;
      naoReconhecidos.push({ codigo: codigo||"",
        produto: nomeDaLinha(linha).slice(0,90) || linha.slice(0,90), valores,
        qtdCargas });
      return;
    }
    if(codigo && consultarProdutoPorCodigo(codigo)){
      const porNome = casarPorNome(nomeDaLinha(linha));
      if(porNome.produto && porNome.produto !== produto && porNome.nota >= 0.85)
        avisos.push("Código " + codigo + " é " + produto +
          ", mas o nome lido parece " + porNome.produto + ". Confira na conferência.");
    }
    if(!pedidos || finais.length < 3){
      /* Produto resolvido (pelo código, via banco SQL, ou pelo nome), mas as
         quantidades não alinharam: continua visível na conferência, já
         selecionado, para digitar as quantidades — nunca some nem chuta
         coluna. Os números lidos vão junto para a pessoa conferir. */
      naoReconhecidos.push({ codigo: codigo||"", produto,
        produtoCatalogo: produto, nomeLido: nomeDaLinha(linha).slice(0,90),
        semQuantidades: true, numerosLidos: finais, qtdCargas,
        valores: Object.fromEntries(
          Array.from({length:qtdCargas}, (_,i)=>[i+1, 0])) });
      return;
    }
    /* Linha repetida idêntica (OCR em faixas sobrepostas / tabela colada 2x):
       não soma de novo. */
    const chaveLinha = norm;
    if(linhasVistas.has(chaveLinha)){
      avisos.push("Linha repetida ignorada: " + produto + ".");
      return;
    }
    linhasVistas.add(chaveLinha);
    if(finais.length > qtdCargas && finais.length < esperado - 1){
      linhasCortadas++;
      avisos.push("Linha cortada de " + produto + ": confira as últimas cargas na conferência.");
    }
    pedidos.forEach((qtd, idx) => {
      if(qtd > 0 && cargas[idx])
        cargas[idx].itens[produto] = (cargas[idx].itens[produto]||0) + qtd;
    });
  });
  /* Anti-absurdo também no caminho de texto: no recorte da 1ª tabela o
     "28145" entrou por aqui (parser de texto) sem selo nenhum. */
  return marcarAbsurdosRevisao({ qtdCargas, origem: origem||"texto/foto",
    naoReconhecidos, avisos, suspeitos:[], linhasSemNumero: linhasCortadas,
    versaoLeitura: MARCADOR_IMPORTACAO,
    cargas: cargas.filter(c => Object.keys(c.itens).length) });
}
/* ---------- Anti-absurdo em TODOS os caminhos de leitura ----------
   Valor > 20000 numa célula, ou >= 10000 muito acima dos demais valores
   da mesma linha (provável fusão de dígitos de colunas vizinhas), nunca
   entra como certo: sempre ⚠️ com aviso, venha de palavras/coordenadas,
   texto puro, mescla de leituras ou votação. Planilha Excel/CSV não
   passa por aqui: célula estruturada é dado, não leitura. */
function motivosAbsurdoValor(valor, outrosValores){
  const motivos = [];
  if(!(valor > 0)) return motivos;
  if(valor > 20000)
    motivos.push("valor absurdo para uma célula (" + valor +
      " cx), provável fusão de dígitos — confira na foto");
  else if(valor >= 10000){
    const outros = (outrosValores || []).filter(v => v > 0);
    if(!outros.length || valor > Math.max(...outros) * 8)
      motivos.push("valor muito acima dos demais da linha (" + valor +
        " cx), provável fusão de dígitos — confira na foto");
  }
  return motivos;
}
function marcarAbsurdosRevisao(revisao){
  if(!revisao) return revisao;
  revisao.suspeitos = revisao.suspeitos || [];
  revisao.avisos = revisao.avisos || [];
  const porProduto = {};
  (revisao.cargas || []).forEach(cg =>
    Object.entries(cg.itens || {}).forEach(([produto, qtd]) => {
      (porProduto[produto] = porProduto[produto] || [])
        .push({ numero: cg.numero, valor: Number(qtd) || 0 });
    }));
  Object.entries(porProduto).forEach(([produto, celulas]) => {
    celulas.forEach(celula => {
      const motivos = motivosAbsurdoValor(celula.valor,
        celulas.filter(c => c !== celula).map(c => c.valor));
      if(!motivos.length) return;
      const ja = revisao.suspeitos.find(s =>
        s.numero === celula.numero && s.produto === produto);
      if(ja){
        if(!/absurdo|fundid|acima dos demais/.test(ja.motivo))
          ja.motivo += "; " + motivos.join("; ");
      } else {
        revisao.suspeitos.push({ numero: celula.numero, produto,
          valor: celula.valor, motivo: motivos.join("; ") });
        const aviso = "Confira " + produto + " na Carga " + celula.numero +
          " (" + celula.valor + " cx lidas): " + motivos.join("; ") +
          ". Corrija na conferência se estiver errado.";
        if(!revisao.avisos.includes(aviso)) revisao.avisos.push(aviso);
      }
    });
  });
  (revisao.naoReconhecidos || []).forEach(item => {
    Object.entries(item.valores || {}).forEach(([numero, qtd]) => {
      const motivos = motivosAbsurdoValor(Number(qtd) || 0,
        Object.entries(item.valores)
          .filter(([n]) => n !== numero).map(([, v]) => Number(v) || 0));
      if(!motivos.length) return;
      const aviso = "Confira " + (item.produto || "item não reconhecido") +
        " na Carga " + numero + " (" + qtd + " cx lidas): " +
        motivos.join("; ") + ". Corrija na conferência se estiver errado.";
      if(!revisao.avisos.includes(aviso)) revisao.avisos.push(aviso);
    });
  });
  return revisao;
}
/* ---------- Leitura por coordenadas (foto OCR / PDF) ----------
   O texto puro perde o alinhamento das colunas quando o OCR dropa um zero
   ou garbla um número ("a15", "o", "Beex"). Com as palavras e suas caixas
   (bbox do Tesseract / itens do PDF), cada número é atribuído à coluna pela
   posição X do cabeçalho: só PEDIDOS CARGA N conta; FABRICA, ESTOQUE e
   FALTA PRODUZIR são faixas ignoradas. O produto vem da consulta SQL pelo
   código; o nome lido só entra se não houver código conhecido. */
function parsePlanejamentoPalavras(palavrasBrutas, origem){
  let palavras = (palavrasBrutas || [])
    .map(p => {
      const b = p && (p.bbox || p);
      const texto = String((p && (p.text != null ? p.text : p.str)) || "").trim();
      if(!texto || !b || ![b.x0,b.y0,b.x1,b.y1].every(v => isFinite(Number(v))))
        return null;
      const confianca = p && (p.confidence != null ? p.confidence : p.confianca);
      return { texto, x0:Number(b.x0), y0:Number(b.y0),
               x1:Number(b.x1), y1:Number(b.y1),
               cx:(Number(b.x0)+Number(b.x1))/2,
               cy:(Number(b.y0)+Number(b.y1))/2,
               altura:Math.max(1, Number(b.y1)-Number(b.y0)),
               confianca: isFinite(Number(confianca)) && confianca != null
                 ? Number(confianca) : null };
    })
    .filter(Boolean)
    .sort((a,b) => (a.cy - b.cy) || (a.x0 - b.x0));
  const vazio = { qtdCargas:0, origem: origem||"foto do planejamento",
    naoReconhecidos:[], avisos:[], suspeitos:[],
    versaoLeitura: MARCADOR_IMPORTACAO, cargas:[], porCoordenadas:true };
  if(!palavras.length) return vazio;
  const normPalavra = p => normalizar(corrigirPalavrasOCR(p.texto));
  const alturas = palavras.map(p => p.altura).sort((a,b)=>a-b);
  const alturaMediana = alturas[Math.floor(alturas.length/2)] || 10;
  const h = alturaMediana;

  /* Faixas horizontais sobrepostas leem a mesma palavra duas vezes, com
     jitter de poucos pixels: duplicata idêntica no mesmo lugar vira uma só
     (fica a de maior confiança). Sem isso a mesma linha entrava com "dois
     números na mesma coluna" e valores truncados competindo. */
  const semDuplicatas = [];
  palavras.forEach(p => {
    const i = semDuplicatas.findIndex(q =>
      normPalavra(q) === normPalavra(p) &&
      Math.abs(q.cx - p.cx) <= h * 0.65 && Math.abs(q.cy - p.cy) <= h * 0.65);
    if(i < 0){ semDuplicatas.push(p); return; }
    if((p.confianca || 0) > (semDuplicatas[i].confianca || 0))
      semDuplicatas[i] = p;
  });
  palavras = semDuplicatas;

  /* Âncoras de cabeçalho: "PEDIDOS CARGA", FABRICA, ESTOQUE, FALTA.
     O número da carga lido no cabeçalho ("4 (CX)") NÃO numera a coluna:
     no OCR real ele já virou "7" e inventou uma Carga 7. Ele serve só de
     sanity check; quem numera é a ORDEM das colunas entre ESTOQUE e FALTA.
     A palavra CARGA parceira é a vizinha imediata à direita, na mesma
     linha — nunca uma CARGA de outra coluna (jitter de cy fazia a âncora
     casar com a CARGA errada e deslocava todas as fronteiras). */
  const ancoras = [];
  palavras.forEach(p => {
    const n = normPalavra(p);
    if(n === "FABRICA" || n === "ESTOQUE" || n === "FALTA"){
      ancoras.push({ tipo:n.toLowerCase(), cx:p.cx, cy:p.cy, y1:p.y1 });
      return;
    }
    if(n !== "PEDIDOS" && n !== "PEDIDO") return;
    const carga = palavras
      .filter(q => q !== p && normPalavra(q) === "CARGA" &&
        Math.abs(q.cy - p.cy) <= h * 0.7 &&
        q.x0 >= p.x1 - h * 0.5 && q.x0 - p.x1 <= h * 2.5)
      .sort((a,b) => a.x0 - b.x0)[0];
    const fimX = carga ? carga.x1 : p.x1;
    const cx = (p.x0 + fimX) / 2;
    let numeroLido = null;
    if(carga){
      const aoLado = palavras
        .filter(q => Math.abs(q.cy - p.cy) <= h * 0.7 &&
          q.x0 >= carga.x1 - 2 && q.x0 - carga.x1 <= h * 1.5 &&
          /^\d{1,2}$/.test(q.texto.trim()))
        .sort((a,b) => a.x0 - b.x0)[0];
      if(aoLado) numeroLido = Number(aoLado.texto.trim());
    }
    if(numeroLido == null){
      /* Número na linha de baixo, sob o centro da coluna ("1 (CX)"). */
      const abaixo = palavras
        .filter(q => q.cy > p.cy + h * 0.4 && q.cy < p.cy + h * 2.2 &&
          Math.abs(q.cx - cx) <= h * 1.6 && /^\d{1,2}$/.test(q.texto.trim()))
        .sort((a,b) => Math.abs(a.cx - cx) - Math.abs(b.cx - cx))[0];
      if(abaixo) numeroLido = Number(abaixo.texto.trim());
    }
    ancoras.push({ tipo:"pedidos", numeroLido, cx, cy:p.cy, y1:p.y1 });
  });
  if(!ancoras.some(a => a.tipo === "pedidos")) return vazio;

  /* Agrupa âncoras em tabelas por Y (cabeçalhos empilhados) e deduplica
     âncoras repetidas da sobreposição de faixas. */
  const tabelas = [];
  ancoras.sort((a,b) => (a.cy - b.cy) || (a.cx - b.cx)).forEach(a => {
    let t = tabelas.find(t => Math.abs(t.cy - a.cy) <= h * 1.6);
    if(!t){ t = { cy:a.cy, colunas:[] }; tabelas.push(t); }
    t.colunas.push(a);
    t.cy = Math.min(t.cy, a.cy);
  });
  tabelas.sort((a,b) => a.cy - b.cy);
  const mediana = lista => {
    if(!lista.length) return null;
    const s = [...lista].sort((a,b)=>a-b);
    return s[Math.floor(s.length/2)];
  };
  tabelas.forEach((t, ti) => {
    t.yInicio = t.cy;
    t.yFim = ti + 1 < tabelas.length ? tabelas[ti+1].cy : Infinity;
    ["fabrica","estoque","falta"].forEach(tipo => {
      t[tipo + "Cx"] = mediana(
        t.colunas.filter(c => c.tipo === tipo).map(c => c.cx));
    });
    const pedidos = t.colunas.filter(c => c.tipo === "pedidos")
      .sort((a,b) => a.cx - b.cx);
    t.ancorasPedidos = [];
    pedidos.forEach(a => {
      const anterior = t.ancorasPedidos[t.ancorasPedidos.length - 1];
      if(anterior && a.cx - anterior.cx < h * 2.2){
        if(anterior.numeroLido == null) anterior.numeroLido = a.numeroLido;
        return;
      }
      t.ancorasPedidos.push(a);
    });
  });
  tabelas.splice(0, tabelas.length,
    ...tabelas.filter(t => t.ancorasPedidos.length));
  if(!tabelas.length) return vazio;

  /* ---------- Geometria global das colunas ----------
     As tabelas empilhadas têm o MESMO layout X. Na leitura real de
     2026-12-22 as âncoras PEDIDOS vieram parciais (números lidos só 3,4;
     no máximo 3 âncoras por tabela) e o ESTOQUE de uma tabela garblou:
     concluir "3 cargas" fundiu a Carga 4 na 3 e, sem limite esquerdo,
     a FABRICA vazou para a "Carga 1". Por isso N e os centros saem da
     geometria conjunta: faixa ESTOQUE..FALTA dividida em colunas iguais,
     clusters de números de TODAS as tabelas, âncoras de todas as tabelas
     e números lidos consistentes — nunca de uma tabela só. */
  const avisos = [];
  const globalCx = tipo => mediana(
    tabelas.map(t => t[tipo + "Cx"]).filter(v => v != null));
  const fabricaCxG = globalCx("fabrica");
  const estoqueCxG = globalCx("estoque");
  const faltaCxG = globalCx("falta");
  tabelas.forEach(t => {
    if(t.fabricaCx == null) t.fabricaCx = fabricaCxG;
    if(t.estoqueCx == null) t.estoqueCx = estoqueCxG;
    if(t.faltaCx == null) t.faltaCx = faltaCxG;
  });
  /* Clusters de números de todas as tabelas (layout igual): só CONFIRMAM
     centro perto de âncora extrapolada; cluster longe à esquerda é
     Fábrica/Estoque e nunca vira Carga 1 (regressão 2026-12-22 it.3:
     6 clusters = Fábrica+Estoque+4 Pedidos numerados a partir da
     Fábrica, foto inteira e recorte). */
  const yPrimeiroCabecalho = Math.min(...tabelas.map(t => t.cy));
  const numericasTodas = palavras.filter(p =>
    p.cy > yPrimeiroCabecalho + h * 1.7 &&
    tabelas.some(t => p.cy > t.cy + h * 1.7 && p.cy < t.yFim) &&
    tokenNumero(p.texto) !== null &&
    !/^[9GQ][9GQ][0-9OIL|SBZ]{4}$/i.test(p.texto.trim()));
  const posCluster = p => (p.cx + p.x1) / 2;
  const clustersNum = [];
  [...numericasTodas].sort((a,b) => posCluster(a) - posCluster(b)).forEach(p => {
    const pos = posCluster(p);
    const ultimo = clustersNum[clustersNum.length - 1];
    if(ultimo && pos - ultimo.ultimaPos <= h * 1.6){
      ultimo.xs.push(pos); ultimo.ultimaPos = pos;
      ultimo.linhas.add(Math.round(p.cy / (h * 1.2)));
    } else {
      clustersNum.push({ xs:[pos], ultimaPos:pos,
        linhas:new Set([Math.round(p.cy / (h * 1.2))]) });
    }
  });
  const clustersFortes = clustersNum
    .filter(c => c.linhas.size >= 2 || numericasTodas.length < 8)
    .map(c => ({ cx: mediana(c.xs), peso: c.xs.length }));

  /* Passo e numeração vêm das ÂNCORAS PEDIDOS/CARGA: espaçamento entre
     âncoras vizinhas (dividido pela diferença dos dígitos lidos, quando
     consistentes) define o passo; dígito consistente fixa qual carga cada
     âncora é, e os centros que faltam são extrapolados à esquerda/direita
     (âncoras parciais (3,4) com passo conhecido ⇒ centros de C1..C4). */
  const evAncoras = Math.max(...tabelas.map(t => t.ancorasPedidos.length));
  const gapsAncora = [];
  tabelas.forEach(t => {
    for(let i = 0; i + 1 < t.ancorasPedidos.length; i++){
      const a = t.ancorasPedidos[i], b = t.ancorasPedidos[i+1];
      const gap = b.cx - a.cx;
      const dn = (a.numeroLido != null && b.numeroLido != null)
        ? b.numeroLido - a.numeroLido : 1;
      if(gap > h * 2.2 && gap < h * 14 && dn >= 1 && dn <= 3)
        gapsAncora.push(gap / dn);
    }
  });
  const passoAncora = gapsAncora.length ? Math.min(...gapsAncora) : null;
  tabelas.forEach(t => {
    const base = t.ancorasPedidos[0];
    t.ancorasPedidos.forEach((a, i) => {
      a.rel = passoAncora ? Math.round((a.cx - base.cx) / passoAncora) : i;
    });
    /* Offset (carga da 1ª âncora) pelos dígitos consistentes: votos de
       numeroLido-rel; dígito isolado só vale se plausível (≤ âncoras+2,
       "7" com 4 colunas é OCR errando o 4). Empate ⇒ menor N. */
    const votos = {};
    t.ancorasPedidos.forEach(a => {
      if(a.numeroLido == null || a.numeroLido < 1 || a.numeroLido > 9) return;
      const off = a.numeroLido - a.rel;
      if(off >= 1 && a.numeroLido <= evAncoras + 2)
        votos[off] = (votos[off] || 0) + 1;
    });
    let offset = null;
    Object.entries(votos).forEach(([off, v]) => {
      off = Number(off);
      if(offset == null || v > votos[offset] ||
         (v === votos[offset] && off < offset)) offset = off;
    });
    if(offset == null){
      /* Sem dígito: distância ESTOQUE→1ª âncora em passos diz se falta
         âncora à esquerda (ESTOQUE e Carga 1 são colunas vizinhas). */
      offset = (t.estoqueCx != null && passoAncora)
        ? Math.max(1, Math.round((base.cx - t.estoqueCx) / passoAncora))
        : 1;
    }
    t.ancorasPedidos.forEach(a => { a.numeroInferido = a.rel + offset; });
  });
  const ancorasInferidas = tabelas.flatMap(t => t.ancorasPedidos);
  const evNumero = Math.max(...ancorasInferidas.map(a => a.numeroInferido));
  /* Falta à direita: distância última âncora→FALTA em passos > 1 indica
     coluna de pedidos sem âncora lida antes do FALTA. */
  let evDireita = 0;
  if(faltaCxG != null && passoAncora){
    const ultimaCx = Math.max(...ancorasInferidas.map(a => a.cx));
    const passos = Math.round((faltaCxG - ultimaCx) / passoAncora);
    if(passos >= 2 && passos <= 3) evDireita = evNumero + passos - 1;
  }
  let evFaixa = 0;
  if(estoqueCxG != null && faltaCxG != null && passoAncora)
    evFaixa = Math.round((faltaCxG - estoqueCxG) / passoAncora) - 1;
  if(evFaixa < evAncoras || evFaixa > evNumero + 1) evFaixa = 0;
  /* Teto de sanidade: N sai da evidência do cabeçalho (âncoras + dígitos
     consistentes + faixa), nunca da contagem de clusters — cluster a
     mais é Fábrica/Estoque/Falta. Só com ≤1 âncora (cabeçalho ilegível)
     os clusters voltam a definir N, como último recurso. */
  let qtdCargas = Math.max(evAncoras, evNumero, evDireita, evFaixa);
  if(evAncoras <= 1 && !ancorasInferidas.some(a => a.numeroLido != null))
    qtdCargas = Math.max(qtdCargas, clustersFortes.filter(c =>
      (estoqueCxG == null || c.cx > estoqueCxG + h * 2) &&
      (faltaCxG == null || c.cx < faltaCxG - h * 2)).length);
  qtdCargas = Math.max(1, Math.min(9, qtdCargas));
  tabelas.forEach(t => {
    const lidos = [...new Set(t.ancorasPedidos
      .map(a => a.numeroLido).filter(n => n != null && n >= 1 && n <= 9))];
    if(lidos.length && Math.max(...lidos) > qtdCargas)
      avisos.push("Número de carga no cabeçalho ilegível (" +
        lidos.join(", ") + "): as colunas foram numeradas pela ordem, " +
        "da esquerda para a direita, entre ESTOQUE e FALTA.");
  });

  /* Centros extrapolados das âncoras; cluster só ajusta centro próximo
     (≤0,4 passo). Parede esquerda dura: centro C1 − passo/2. */
  const passoGrade = passoAncora || h * 5;
  let centrosGrade;
  if(passoAncora){
    centrosGrade = Array.from({length:qtdCargas}, (_,i) => {
      const k = i + 1;
      return mediana(ancorasInferidas.map(a =>
        a.cx + (k - a.numeroInferido) * passoAncora));
    });
  } else if(estoqueCxG != null && faltaCxG != null){
    const passo = (faltaCxG - estoqueCxG) / (qtdCargas + 1);
    centrosGrade = Array.from({length:qtdCargas},
      (_,i) => estoqueCxG + passo * (i + 1));
  } else {
    centrosGrade = ancorasInferidas.map(a => a.cx)
      .filter((cx,i,arr) => arr.findIndex(c => Math.abs(c-cx) <= h*2.2) === i)
      .sort((a,b) => a - b).slice(0, qtdCargas);
    while(centrosGrade.length < qtdCargas)
      centrosGrade.push((centrosGrade[centrosGrade.length - 1] || 0) + passoGrade);
  }
  const paredeEsquerda = centrosGrade[0] - passoGrade / 2;
  const paredeDireita = centrosGrade[centrosGrade.length - 1] + passoGrade / 2;
  const clustersDescartados = clustersFortes.filter(c =>
    c.cx < paredeEsquerda || c.cx > paredeDireita);
  if(clustersDescartados.length && evAncoras >= 2)
    avisos.push("Colunas fora dos PEDIDOS (Fábrica/Estoque/Falta) foram " +
      "ignoradas: só as " + qtdCargas + " coluna(s) de pedidos do " +
      "cabeçalho entraram.");
  centrosGrade = centrosGrade.map(cx => {
    const perto = clustersFortes
      .filter(c => Math.abs(c.cx - cx) <= passoGrade * 0.4)
      .sort((a,b) => Math.abs(a.cx - cx) - Math.abs(b.cx - cx))[0];
    return perto ? (cx + perto.cx) / 2 : cx;
  }).sort((a,b) => a - b);
  tabelas.forEach(t => {
    t.espacamento = passoGrade;
    t.colunasPedidos = centrosGrade.map((cx, i) => {
      const numero = i + 1;
      const xMin = i === 0 ? cx - passoGrade / 2
                           : (centrosGrade[i-1] + cx) / 2;
      const xMax = i === centrosGrade.length - 1 ? cx + passoGrade / 2
                           : (cx + centrosGrade[i+1]) / 2;
      return { numero, cx, xMin, xMax };
    });
  });

  /* Linhas: palavras abaixo do cabeçalho da tabela, agrupadas por Y. */
  const porNumero = {}, naoReconhecidos = [], suspeitos = [];
  const vistos = new Set();
  const linhasSemNumero = [];
  tabelas.forEach(t => {
    const daTabela = palavras.filter(p =>
      p.cy > t.cy + h * 0.8 && p.cy < t.yFim);
    const linhas = [];
    daTabela.forEach(p => {
      let linha = linhas.find(l =>
        Math.abs(l.cy - p.cy) <= Math.max(h * 0.7, p.altura * 0.7));
      if(!linha){ linha = { cy:p.cy, palavras:[] }; linhas.push(linha); }
      linha.palavras.push(p);
    });
    linhas.sort((a,b) => a.cy - b.cy).forEach(linha => {
      const ps = linha.palavras.sort((a,b) => a.x0 - b.x0);
      const textoLinha = ps.map(p => p.texto).join(" ");
      const norm = normalizar(textoLinha);
      if(/^(CODIGO|PRODUTO)\b/.test(norm)) return;
      /* Segunda linha do cabeçalho ("1 (CX) 2 (CX) ...") não é produto. */
      if(ps.every(p => /^\(?CX\)?$/i.test(p.texto.trim()) ||
          /^\d{1,2}$/.test(p.texto.trim()) ||
          /^(FABRICA|ESTOQUE|FALTA|PRODUZIR|PEDIDOS|CARGA)$/.test(normPalavra(p))))
        return;
      if(/\b(TOTAL|SUBTOTAL)\b/.test(nomeDaLinha(textoLinha).toUpperCase())) return;
      const codigo = extrairCodigo(textoLinha);
      /* Quantidades: palavras numéricas dentro da faixa X de cada coluna.
         Valor com sinal de leitura incerta (letra colada = dígito cortado,
         confiança baixa, colado na fronteira, dois números competindo) não
         entra como certo: vai marcado para conferir/digitar na conferência. */
      const valores = {}, numerosLidos = [], motivosPorCarga = {};
      let leuNumeroPedidos = false;
      const colunasSemNumero = [];
      t.colunasPedidos.forEach(col => {
        const naColuna = ps.filter(p => p.cx >= col.xMin && p.cx < col.xMax &&
          /* Parede dura: borda direita na faixa do ESTOQUE (ou esquerda na
             do FALTA) é número da coluna vizinha/fundido, nunca pedido. */
          (t.estoqueCx == null || p.x1 > t.estoqueCx + h * 0.5) &&
          (t.faltaCx == null || p.x0 < t.faltaCx - h * 0.5));
        const numeros = [];
        naColuna.forEach(p => {
          if(/^[—–−-]$/.test(p.texto.trim())){
            if(numeros.length) numeros[numeros.length-1].valor =
              -Math.abs(numeros[numeros.length-1].valor);
            return;
          }
          const n = tokenNumero(p.texto);
          if(n === null ||
             /^[9GQ][9GQ][0-9OIL|SBZ]{4}$/i.test(p.texto.trim())) return;
          const motivos = [];
          if(/^[A-Za-z]{1,2}\d/.test(p.texto.trim()))
            motivos.push("letra colada no número (“" + p.texto.trim() +
              "”), dígito pode ter sido cortado");
          else if(/[OoIl|]/.test(p.texto.trim()) && p.texto.trim().length > 1)
            motivos.push("número lido com letra no lugar de dígito (“" +
              p.texto.trim() + "”)");
          /* Selo só com motivo real: na foto real, confiança ~50% é o
             normal dos números certos; marcar tudo (28/32) inutiliza o
             selo. Limiar 45% pega só a leitura realmente fraca. */
          if(p.confianca != null && p.confianca < 45)
            motivos.push("confiança muito baixa do OCR (" +
              Math.round(p.confianca) + "%)");
          if(Math.min(p.cx - col.xMin, col.xMax - p.cx) <
             t.espacamento * 0.10)
            motivos.push("número colado na fronteira da coluna, pode ser da carga vizinha");
          if(p.x1 - p.x0 > t.espacamento * 0.85)
            motivos.push("número largo demais para a coluna (“" +
              p.texto.trim() + "”), pode ser dois números fundidos");
          if(Math.abs(n) > 20000)
            motivos.push("valor absurdo para uma célula (" + n +
              " cx), provável fusão de dígitos — confira na foto");
          numeros.push({ valor:n, texto:p.texto.trim(), cx:p.cx,
            confianca:p.confianca, motivos });
        });
        /* Mesmo valor lido duas vezes (faixa sobreposta) é um só. */
        const distintos = [];
        numeros.forEach(n => {
          if(!distintos.some(d => d.valor === n.valor &&
              Math.abs(d.cx - n.cx) <= h * 1.2)) distintos.push(n);
        });
        let escolhido = null;
        if(distintos.length === 1) escolhido = distintos[0];
        else if(distintos.length >= 2){
          /* "1 234" = 1234 (milhar partido, partes vizinhas). */
          const ordenados = [...distintos].sort((a,b) => a.cx - b.cx);
          if(distintos.length === 2 && ordenados[0].valor > 0 &&
             ordenados[0].valor < 100 && ordenados[1].valor >= 100 &&
             ordenados[1].valor <= 999 &&
             ordenados[1].cx - ordenados[0].cx < t.espacamento * 0.45 &&
             !ordenados[0].motivos.length && !ordenados[1].motivos.length){
            escolhido = { valor: ordenados[0].valor * 1000 + ordenados[1].valor,
              texto: ordenados[0].texto + " " + ordenados[1].texto,
              cx: col.cx, confianca: null, motivos: [] };
          } else {
            /* Dois números competindo (ex.: leitura cheia x truncada):
               fica o de maior confiança / mais dígitos, marcado suspeito. */
            escolhido = [...distintos].sort((a,b) => {
              const confA = a.confianca == null ? 70 : a.confianca;
              const confB = b.confianca == null ? 70 : b.confianca;
              if(Math.abs(confA - confB) >= 20) return confB - confA;
              const digA = String(Math.abs(a.valor)).length;
              const digB = String(Math.abs(b.valor)).length;
              if(digA !== digB) return digB - digA;
              return Math.abs(b.valor) - Math.abs(a.valor);
            })[0];
            escolhido.motivos = escolhido.motivos.concat(
              "dois números na mesma coluna (" +
              distintos.map(d => d.texto).join(" e ") + ")");
          }
        }
        if(escolhido){
          /* Milhar partido ("99 999") e competidores podem gerar absurdo
             sem motivo do token: o selo vale para o valor final. */
          if(Math.abs(escolhido.valor) > 20000 &&
             !escolhido.motivos.some(m => /absurdo/.test(m)))
            escolhido.motivos = escolhido.motivos.concat(
              "valor absurdo para uma célula (" + escolhido.valor +
              " cx), provável fusão de dígitos — confira na foto");
          leuNumeroPedidos = true;
          numerosLidos.push(escolhido.valor);
          if(escolhido.valor > 0){
            valores[col.numero] = (valores[col.numero]||0) + escolhido.valor;
            if(escolhido.motivos.length)
              motivosPorCarga[col.numero] = escolhido.motivos;
          } else if(escolhido.motivos.length &&
                    escolhido.motivos.some(m => /cortado|letra/.test(m))){
            motivosPorCarga[col.numero] = escolhido.motivos;
          }
        } else colunasSemNumero.push(col.numero);
      });
      const doBanco = codigo && consultarProdutoPorCodigo(codigo);
      const produto = doBanco ? doBanco.nome : casarProduto(textoLinha);
      if(!produto){
        if(!codigo && !Object.keys(valores).length) return; // rodapé/texto solto
        naoReconhecidos.push({ codigo: codigo||"",
          produto: nomeDaLinha(textoLinha).slice(0,90) || textoLinha.slice(0,90),
          valores, qtdCargas });
        return;
      }
      if(doBanco){
        const porNome = casarPorNome(nomeDaLinha(textoLinha));
        if(porNome.produto && porNome.produto !== produto && porNome.nota >= 0.85)
          avisos.push("Código " + codigo + " é " + produto +
            ", mas o nome lido parece " + porNome.produto + ". Confira na conferência.");
      }
      if(!Object.keys(valores).length){
        /* Zeros lidos em todas as colunas = sem pedido, não entra (regra do
           > 0). Nenhum número lido = continua visível para lançar manual. */
        if(leuNumeroPedidos) return;
        naoReconhecidos.push({ codigo: codigo||"", produto,
          produtoCatalogo: produto, nomeLido: nomeDaLinha(textoLinha).slice(0,90),
          semQuantidades: true, numerosLidos, qtdCargas,
          valores: Object.fromEntries(
            Array.from({length:qtdCargas}, (_,i)=>[i+1, 0])) });
        return;
      }
      /* Faixas horizontais sobrepostas leem a mesma linha duas vezes:
         duplicata idêntica não soma de novo. */
      const chave = produto + "|" + Object.entries(valores).sort()
        .map(([n,q]) => n + "=" + q).join(";");
      if(vistos.has(chave)){
        avisos.push("Linha repetida ignorada: " + produto + ".");
        return;
      }
      vistos.add(chave);
      /* Absurdo relativo: valor muito acima dos demais da própria linha
         (ex.: fusão "5"+"3750"=53750) nunca entra como certo. */
      const valsLinha = Object.values(valores).filter(v => v > 0)
        .sort((a,b) => b - a);
      if(valsLinha.length && valsLinha[0] >= 10000 && valsLinha[0] <= 20000 &&
         (valsLinha.length === 1 || valsLinha[0] > valsLinha[1] * 8)){
        const numeroAbsurdo = Object.keys(valores)
          .find(n => valores[n] === valsLinha[0]);
        const motivo = "valor muito acima dos demais da linha (" +
          valsLinha[0] + " cx), provável fusão de dígitos — confira na foto";
        motivosPorCarga[numeroAbsurdo] =
          (motivosPorCarga[numeroAbsurdo] || []).concat(motivo);
      }
      Object.entries(motivosPorCarga).forEach(([numero, motivos]) => {
        suspeitos.push({ numero:Number(numero), produto,
          valor: valores[numero] || 0, motivo: motivos.join("; ") });
      });
      if(colunasSemNumero.length)
        linhasSemNumero.push(produto + " (Carga " +
          colunasSemNumero.join(", ") + ")");
      Object.entries(valores).forEach(([numero, qtd]) => {
        const n = Number(numero);
        if(!porNumero[n]) porNumero[n] = { numero:n, itens:{} };
        porNumero[n].itens[produto] = (porNumero[n].itens[produto]||0) + qtd;
      });
    });
  });
  /* Absurdos/fundidos primeiro: são os que não podem passar batido. */
  suspeitos.sort((a,b) =>
    (/absurdo|fundid/.test(b.motivo) ? 1 : 0) -
    (/absurdo|fundid/.test(a.motivo) ? 1 : 0));
  suspeitos.slice(0, 12).forEach(s => {
    avisos.push("Confira " + s.produto + " na Carga " + s.numero +
      (s.valor > 0 ? " (" + s.valor + " cx lidas)" : "") + ": " + s.motivo +
      ". Corrija na conferência se estiver errado.");
  });
  if(suspeitos.length > 12)
    avisos.push("E mais " + (suspeitos.length - 12) +
      " valor(es) com leitura incerta marcados com ⚠️ na conferência.");
  if(linhasSemNumero.length)
    avisos.push(linhasSemNumero.length +
      " linha(s) com coluna sem número lido (pode ser zero ou valor cortado): " +
      linhasSemNumero.slice(0, 5).join("; ") +
      (linhasSemNumero.length > 5 ? "…" : "") + ". Confira na foto.");
  const cargas = Object.values(porNumero).sort((a,b) => a.numero - b.numero);
  return marcarAbsurdosRevisao({ qtdCargas, origem: origem||"foto do planejamento",
    naoReconhecidos, avisos, suspeitos, versaoLeitura: MARCADOR_IMPORTACAO,
    cargas, porCoordenadas:true, linhasSemNumero: linhasSemNumero.length,
    /* Geometria para a segunda passada de OCR só nos números (lerFoto). */
    geometria: { qtdCargas, tabelas: tabelas.map(t => ({
      cy:t.cy, yFim:t.yFim, estoqueCx:t.estoqueCx, faltaCx:t.faltaCx,
      espacamento:t.espacamento,
      centros:t.colunasPedidos.map(c => c.cx) })) } });
}
/* ---------- Votação entre leituras da foto ----------
   O gargalo da foto real não é mais geometria: é o OCR não ler dígitos
   (foto 1575px, dígito ~12px; "1451" vira "141", linha some). Uma
   passada só não tem como saber que cortou. Por isso lerFoto roda
   pré-processamentos diferentes (curva S na foto inteira; binarização
   adaptativa e cinza sem curva só na faixa Pedidos, com whitelist de
   dígitos) e esta função vota por produto+carga:
   - 2+ leituras concordando = valor confiante, sem selo;
   - sem concordância = fica o valor mais plausível (truncamento =>
     o mais longo; absurdo nunca vence alternativa sã), marcado ⚠️
     com os valores que cada leitura deu;
   - item que só uma leitura viu entra marcado ⚠️ (pode ser zero nas
     outras, ou dígito que só ela pegou);
   - absurdo/fusão provável sempre ⚠️, mesmo com maioria. */
function escolherValorVotacao(valores){
  const contagem = {};
  valores.forEach(v => { contagem[v] = (contagem[v] || 0) + 1; });
  const ordenados = Object.entries(contagem)
    .map(([v, n]) => ({ valor:Number(v), n }))
    .sort((a,b) => b.n - a.n);
  if(ordenados[0].n >= 2)
    return { valor: ordenados[0].valor, concordancia: ordenados[0].n };
  let candidatos = [...new Set(valores)];
  const saos = candidatos.filter(v => v <= 20000);
  if(saos.length) candidatos = saos;
  /* Truncamento: o valor com mais dígitos do qual o outro é
     subsequência ("141" é "1451" sem o 5; "156" é "1563" sem o 3) é a
     leitura que pegou o dígito que a outra dropou. */
  const ehSubsequencia = (curto, longo) => {
    let i = 0;
    for(const ch of longo) if(ch === curto[i]) i++;
    return i === curto.length;
  };
  const porDigitos = [...candidatos].sort((a,b) =>
    String(b).length - String(a).length || b - a);
  const topo = porDigitos[0];
  if(porDigitos.length > 1 && porDigitos.slice(1).some(v =>
       String(v).length < String(topo).length &&
       ehSubsequencia(String(v), String(topo))))
    return { valor: topo, concordancia: 1 };
  const mediana = [...candidatos].sort((a,b) => a - b);
  return { valor: mediana[Math.floor((mediana.length - 1) / 2)],
           concordancia: 1 };
}
function votarLeiturasFoto(revisoes, origem){
  const validas = (revisoes || []).filter(r => r &&
    ((r.cargas || []).length || (r.naoReconhecidos || []).length));
  if(!validas.length) return (revisoes || [])[0] || null;
  if(validas.length === 1) return marcarAbsurdosRevisao(validas[0]);
  const totalPassadas = validas.length;
  const votos = {};        // "numero|produto" -> {numero, produto, valores[]}
  const motivosEstruturais = {}; // chave -> [motivos que valem mesmo concordando]
  validas.forEach(revisao => {
    (revisao.cargas || []).forEach(cg =>
      Object.entries(cg.itens || {}).forEach(([produto, qtd]) => {
        if(!(Number(qtd) > 0)) return;
        const chave = cg.numero + "|" + produto;
        if(!votos[chave])
          votos[chave] = { numero: cg.numero, produto, valores: [] };
        votos[chave].valores.push(Number(qtd));
      }));
    (revisao.suspeitos || []).forEach(s => {
      /* Fronteira de coluna, número largo e absurdo são estruturais:
         concordar no valor não prova que a coluna está certa. Confiança
         baixa/letra colada, ao contrário, a concordância entre
         pré-processamentos diferentes resolve. */
      if(!/fronteira|largo|absurdo|fundid|acima dos demais|dois números/
           .test(s.motivo)) return;
      const chave = s.numero + "|" + s.produto;
      (motivosEstruturais[chave] = motivosEstruturais[chave] || [])
        .push(s.motivo);
    });
  });
  const porNumero = {}, suspeitos = [];
  let concordantes = 0, divergentes = 0, soUma = 0;
  Object.values(votos).forEach(voto => {
    const escolha = escolherValorVotacao(voto.valores);
    if(!porNumero[voto.numero])
      porNumero[voto.numero] = { numero: voto.numero, itens: {} };
    porNumero[voto.numero].itens[voto.produto] = escolha.valor;
    const motivos = [...new Set(
      motivosEstruturais[voto.numero + "|" + voto.produto] || [])];
    if(escolha.concordancia >= 2) concordantes++;
    else if(voto.valores.length >= 2){
      divergentes++;
      motivos.push("leituras divergentes (" +
        voto.valores.join(" x ") + " cx); valeu " + escolha.valor +
        " cx — confira na foto");
    } else {
      soUma++;
      motivos.push("só uma das " + totalPassadas +
        " leituras viu este valor (" + escolha.valor +
        " cx); nas outras a coluna veio sem número (pode ser zero) — confira na foto");
    }
    if(motivos.length)
      suspeitos.push({ numero: voto.numero, produto: voto.produto,
        valor: escolha.valor, motivo: motivos.join("; ") });
  });
  /* Itens para conferir: união das leituras; quem ganhou quantidade em
     alguma leitura sai da lista de "sem quantidades". */
  const produtosComValor = new Set(
    Object.values(votos).map(v => v.produto));
  const naoRecPorChave = {};
  validas.forEach(revisao => {
    (revisao.naoReconhecidos || []).forEach(item => {
      if(item.semQuantidades && item.produtoCatalogo &&
         produtosComValor.has(item.produtoCatalogo)) return;
      const chave = (item.codigo || "") + "|" +
        (item.produtoCatalogo || item.produto || "");
      const atual = naoRecPorChave[chave];
      const qtdValores = it => Object.values(it.valores || {})
        .filter(q => Number(q) > 0).length;
      if(!atual || qtdValores(item) > qtdValores(atual))
        naoRecPorChave[chave] = item;
    });
  });
  const naoReconhecidos = Object.values(naoRecPorChave);
  const avisos = [];
  validas.forEach(revisao => {
    (revisao.avisos || []).forEach(aviso => {
      /* Avisos "Confira ..." de cada passada são regenerados abaixo a
         partir dos suspeitos finais, sem triplicar. */
      if(/^Confira /.test(aviso) ||
         /valor\(es\) com leitura incerta/.test(aviso)) return;
      if(!avisos.includes(aviso)) avisos.push(aviso);
    });
  });
  suspeitos.sort((a,b) =>
    (/absurdo|fundid/.test(b.motivo) ? 1 : 0) -
    (/absurdo|fundid/.test(a.motivo) ? 1 : 0));
  const cargas = Object.values(porNumero).sort((a,b) => a.numero - b.numero);
  const itens = cargas.reduce((s,c) => s + Object.keys(c.itens).length, 0);
  const semQuantidades = naoReconhecidos.filter(i => i.semQuantidades).length;
  const linhasSemNumero = Math.max(
    ...validas.map(r => r.linhasSemNumero || 0), 0);
  const resultado = marcarAbsurdosRevisao({
    qtdCargas: Math.max(...validas.map(r => r.qtdCargas || 0),
      ...cargas.map(c => c.numero), 0),
    origem: origem || validas[0].origem || "foto do planejamento",
    naoReconhecidos, avisos, suspeitos, cargas, porCoordenadas: true,
    linhasSemNumero, versaoLeitura: MARCADOR_IMPORTACAO,
    geometria: (validas.find(r => r.geometria) || {}).geometria,
    votacao: { passadas: totalPassadas, itens, concordantes,
      divergentes, soUma, semQuantidades, linhasSemNumero }
  });
  /* Avisos dos suspeitos finais (absurdos primeiro), sem inundar. */
  const finais = resultado.suspeitos;
  finais.slice(0, 12).forEach(s => {
    resultado.avisos.push("Confira " + s.produto + " na Carga " + s.numero +
      (s.valor > 0 ? " (" + s.valor + " cx lidas)" : "") + ": " + s.motivo +
      ". Corrija na conferência se estiver errado.");
  });
  if(finais.length > 12)
    resultado.avisos.push("E mais " + (finais.length - 12) +
      " valor(es) com leitura incerta marcados com ⚠️ na conferência.");
  if(concordantes)
    resultado.avisos.push(concordantes + " valor(es) confirmado(s) por " +
      "duas ou mais leituras da foto; os demais estão marcados com ⚠️.");
  /* Status honesto: leitura fraca recomenda o caminho confiável, sem
     bloquear o uso da conferência manual. */
  const incertos = finais.length + semQuantidades;
  if(!itens || incertos >= Math.max(4, itens * 0.3) ||
     linhasSemNumero >= Math.max(4, itens * 0.4))
    resultado.avisoQualidade = "Leitura da foto fraca: " + itens +
      " item(ns) com quantidade, " + finais.length +
      " valor(es) incerto(s) ⚠️, " + semQuantidades +
      " item(ns) sem quantidades e " + linhasSemNumero +
      " linha(s) com coluna sem número. Confira tudo na foto antes de " +
      "aplicar; se puder, envie a planilha Excel do planejamento ou " +
      "fotografe cada tabela de perto, reta e sem reflexo.";
  return resultado;
}
/* Prefere a leitura por coordenadas quando ela resolve mais itens com
   quantidade; senão fica o parser de texto (fallback). */
function escolherMelhorLeitura(porCoordenadas, porTexto){
  const contar = r => (r && r.cargas || []).reduce(
    (s,c) => s + Object.keys(c.itens).length, 0);
  if(porCoordenadas && contar(porCoordenadas) > 0 &&
     contar(porCoordenadas) >= contar(porTexto))
    return marcarAbsurdosRevisao(porCoordenadas);
  return marcarAbsurdosRevisao(porTexto || porCoordenadas);
}
function resumoLeitura(revisao, rotulo){
  const itens = (revisao.cargas||[]).reduce((n,c)=>n+Object.keys(c.itens).length,0);
  const naoRec = (revisao.naoReconhecidos||[]).length;
  let texto = rotulo + " " + itens + " item(ns) em " + (revisao.cargas||[]).length +
    " carga(s) lido(s). Confira os valores abaixo antes de aplicar.";
  if(naoRec) texto += " " + naoRec + " item(ns) não reconhecido(s) para você conferir/mapear.";
  if(revisao.votacao)
    texto += " " + revisao.votacao.passadas + " leituras da foto votaram: " +
      revisao.votacao.concordantes + " valor(es) confirmado(s), " +
      (revisao.suspeitos || []).length + " incerto(s) ⚠️.";
  if((revisao.avisos||[]).length) texto += " Há avisos de linhas cortadas/repetidas na conferência.";
  if(revisao.avisoQualidade) texto += " ⚠️ " + revisao.avisoQualidade;
  return texto;
}

/* Linhas estruturadas (Excel/CSV): usa SOMENTE colunas PEDIDOS CARGA N. */
function numeroCelula(v){
  if(v == null || v === "") return 0;
  if(typeof v === "number") return isFinite(v) ? Math.round(v) : 0;
  let s = String(v).trim();
  const parenteses = s.match(/^\((.+)\)$/);
  if(parenteses) s = "-" + parenteses[1];
  /* Notação científica em texto ("1e3") é número, não "13". */
  if(/^-?\d+(?:[.,]\d+)?[eE][+-]?\d+$/.test(s)){
    const n = Number(s.replace(",", "."));
    return isFinite(n) ? Math.round(n) : 0;
  }
  const m = s.match(/-?\d[\d.,]*/);
  if(!m) return 0;
  s = m[0];
  if(s.includes(",")){
    /* pt-BR: ponto é milhar, vírgula é decimal (1.234,00 / 20,00). */
    s = s.replace(/\./g, "").replace(",", ".");
  } else if(/^-?\d{1,3}(\.\d{3})+$/.test(s)){
    s = s.replace(/\./g, "");
  }
  const n = Number(s);
  return isFinite(n) ? Math.round(n) : 0;
}
function detectarCabecalhoPlanilha(linhas, indice){
  const atual = linhas[indice] || [];
  const proxima = linhas[indice+1] || [];
  const largura = Math.max(atual.length, proxima.length);
  const combinar = (preencherDireita) => {
    const topo = [];
    let ultimo = "";
    for(let i=0;i<largura;i++){
      let celula = atual[i] == null ? "" : String(atual[i]);
      if(preencherDireita){
        if(celula.trim()) ultimo = celula; else celula = ultimo;
      }
      topo.push(celula);
    }
    return topo.map((celula,i) =>
      (celula + " " + (proxima[i] == null ? "" : String(proxima[i]))).trim());
  };
  const candidatos = [
    { celulas: atual.map(c => c == null ? "" : String(c)), consumidas: 1 },
    { celulas: combinar(false), consumidas: 2 },
    { celulas: combinar(true), consumidas: 2 }
  ];
  let melhor = null;
  const atualPareceCabecalho = /PEDIDOS|CARGA|CODIGO|PRODUTO|FABRICA|ESTOQUE/
    .test(atual.map(c => normalizar(c)).join(" "));
  candidatos.forEach(candidato => {
    /* Combinar com a linha seguinte só se esta já parece cabeçalho;
       senão a última linha de dados + cabeçalho repetido viraria "cabeçalho"
       e o item sumiria (tabelas empilhadas). */
    if(candidato.consumidas > 1 && !atualPareceCabecalho) return;
    /* Combinar 2 linhas só vale se a linha de baixo tem cara de cabeçalho
       ("1 (CX)"), não de dados — senão "PEDIDOS CARGA" + valor 10 da
       primeira linha de produto inventa uma "Carga 10" e come o item. */
    if(candidato.consumidas > 1){
      const celulasBaixo = proxima.map(c => String(c == null ? "" : c).trim()).filter(Boolean);
      const baixoPareceCabecalho = celulasBaixo.length > 0 && celulasBaixo.every(c =>
        /^\(?CX\)?$/i.test(c) || /^\d{1,2}\s*(\(CX\))?$/i.test(c) ||
        /PEDIDOS|CARGA/i.test(c));
      const topoTemPedidos = atual.some(c => /PEDIDOS/i.test(String(c == null ? "" : c)));
      if(topoTemPedidos && !baixoPareceCabecalho) return;
    }
    const norm = candidato.celulas.map(c => normalizar(c));
    const pedidos = {};
    let duplicadas = 0;
    norm.forEach((c,i) => {
      const m = c.match(/(?:PEDIDOS?\s+(?:DA\s+)?)?CARGA\s*0*(\d+)\b/);
      if(m && /PEDIDO|CARGA/.test(c)){
        const numero = Number(m[1]);
        /* Número de carga são é 1..9; coluna duplicada mantém a primeira. */
        if(numero >= 1 && numero <= 9){
          if(pedidos[numero] === undefined) pedidos[numero] = i;
          else duplicadas++;
        }
      }
    });
    if(!Object.keys(pedidos).length){
      const semNumero = norm.findIndex(c => /PEDIDOS/.test(c) && /CARGA/.test(c));
      if(semNumero >= 0) pedidos[1] = semNumero;
    }
    if(!Object.keys(pedidos).length) return;
    const codigo = norm.findIndex(c => /\bCODIGO\b|^COD\b|\bSKU\b/.test(c));
    let produto = norm.findIndex(c => /PRODUTO|ITEM|DESCRICAO|MERCADORIA/.test(c));
    if(produto < 0 && codigo < 0) return;
    if(produto < 0){
      produto = codigo + 1;
      if(Object.values(pedidos).includes(produto)) produto = -1;
    }
    const mapa = { codigo, produto, pedidos, duplicadas };
    if(!melhor || Object.keys(pedidos).length > Object.keys(melhor.mapa.pedidos).length)
      melhor = { mapa, consumidas: candidato.consumidas };
  });
  return melhor;
}
function parsePlanejamentoRows(linhas, origem){
  let mapa = null; // {codigo, produto, pedidos:{numero:coluna}}
  let ultimoCodigo = "", ultimoNome = "";
  const porNumero = {}; const naoReconhecidos = []; const avisos = [];
  const lista = linhas || [];
  for(let indice=0; indice<lista.length; indice++){
    const linha = lista[indice];
    if(!Array.isArray(linha)) continue;
    const cabecalho = detectarCabecalhoPlanilha(lista, indice);
    if(cabecalho){
      mapa = cabecalho.mapa;
      if(mapa.duplicadas)
        avisos.push("Coluna PEDIDOS CARGA duplicada na planilha: valeu a primeira de cada número. Confira os valores.");
      ultimoCodigo = ""; ultimoNome = "";
      indice += cabecalho.consumidas - 1;
      continue;
    }
    if(!mapa) continue;
    let codigo = mapa.codigo >= 0 ? String(linha[mapa.codigo]==null?"":linha[mapa.codigo]).trim() : "";
    codigo = codigo.replace(/^(\d+)\.0+$/,"$1");
    let nome = mapa.produto >= 0 ? String(linha[mapa.produto]==null?"":linha[mapa.produto]).trim() : "";
    if(/^(TOTAL|SUBTOTAL)\b/.test(normalizar(nome))) continue;
    const valores = {};
    let formulaSemValor = false;
    Object.entries(mapa.pedidos).forEach(([numero,col]) => {
      if(linha[col] === "__FORMULA_SEM_VALOR__"){ formulaSemValor = true; return; }
      const qtd = numeroCelula(linha[col]);
      if(qtd > 0) valores[Number(numero)] = qtd;
      else if(qtd < 0)
        avisos.push("Quantidade negativa ignorada na Carga " + numero +
          (nome ? " (" + nome + ")" : "") + ": confira a planilha.");
    });
    if(formulaSemValor && (codigo || nome)){
      naoReconhecidos.push({ codigo: extrairCodigo(codigo) || codigo,
        produto: nome || codigo, valores: {} });
      avisos.push("Item com fórmula sem valor calculado ficou para conferência manual: " +
        (nome || codigo) + ".");
    }
    if(!Object.keys(valores).length){
      if(codigo || nome){ ultimoCodigo = codigo; ultimoNome = nome; }
      continue;
    }
    /* Linha com quantidades mas sem código/produto (total sem rótulo ou
       célula mesclada): nunca soma no produto anterior em silêncio —
       aparece na conferência para mapear ou ignorar. */
    if(!codigo && !nome){
      naoReconhecidos.push({ codigo: "", produto: "(linha sem código/produto)", valores });
      continue;
    }
    if(codigo || nome){ ultimoCodigo = codigo; ultimoNome = nome; }
    const doBanco = codigo && consultarProdutoPorCodigo(codigo);
    const produto = (doBanco && doBanco.nome) || casarProduto(codigo + " " + nome);
    if(produto && doBanco && nome){
      const porNome = casarPorNome(nome);
      if(porNome.produto && porNome.produto !== produto && porNome.nota >= 0.85)
        avisos.push("Código " + codigo + " é " + produto +
          ", mas o nome na planilha parece " + porNome.produto + ". Confira na conferência.");
    }
    if(!produto){
      naoReconhecidos.push({ codigo: extrairCodigo(codigo) || codigo,
        produto: nome || codigo, valores });
      continue;
    }
    Object.entries(valores).forEach(([numero,qtd]) => {
      const n = Number(numero);
      if(!porNumero[n]) porNumero[n] = { numero:n, itens:{} };
      porNumero[n].itens[produto] = (porNumero[n].itens[produto]||0) + qtd;
    });
  }
  const cargas = Object.values(porNumero).sort((a,b)=>a.numero-b.numero);
  return { qtdCargas: cargas.length ? Math.max(...cargas.map(c=>c.numero)) : 0,
    origem: origem||"planilha Excel", naoReconhecidos, avisos,
    versaoLeitura: MARCADOR_IMPORTACAO, cargas,
    temColunasPedidos: !!mapa };
}

function mesclarRevisoes(lista, origem){
  const porNumero = {}; const naoReconhecidos = []; const avisos = [];
  const suspeitos = []; let temColunas = false;
  lista.forEach(r => {
    if(r.temColunasPedidos) temColunas = true;
    (r.naoReconhecidos||[]).forEach(x => naoReconhecidos.push(x));
    (r.avisos||[]).forEach(x => { if(!avisos.includes(x)) avisos.push(x); });
    (r.suspeitos||[]).forEach(x => suspeitos.push(x));
    (r.cargas||[]).forEach(cg => {
      if(!porNumero[cg.numero]) porNumero[cg.numero] = { numero:cg.numero, itens:{} };
      Object.entries(cg.itens).forEach(([p,q]) => {
        porNumero[cg.numero].itens[p] = (porNumero[cg.numero].itens[p]||0) + Number(q||0);
      });
    });
  });
  const cargas = Object.values(porNumero).sort((a,b)=>a.numero-b.numero);
  const resultado = { qtdCargas: cargas.length ? Math.max(...cargas.map(c=>c.numero)) : 0,
    origem, naoReconhecidos, avisos, suspeitos,
    versaoLeitura: MARCADOR_IMPORTACAO,
    cargas, temColunasPedidos: temColunas };
  /* Mescla de leituras (foto/texto/PDF) também passa pelo anti-absurdo:
     somar duas leituras pode fabricar um 28145 que nenhuma tinha.
     Planilha Excel/CSV é dado estruturado e não ganha selo. */
  if(!/planilha|excel|csv/i.test(String(origem || "")))
    marcarAbsurdosRevisao(resultado);
  return resultado;
}
/* Células mescladas: o SheetJS só entrega o valor no canto superior esquerdo;
   espalha para toda a área mesclada para cabeçalho/produto não sumirem. */
function expandirMescladas(aba){
  if(!aba || !Array.isArray(aba["!merges"]) || !aba["!merges"].length) return aba;
  const copia = Object.assign({}, aba);
  aba["!merges"].forEach(intervalo => {
    const origem = XLSX.utils.encode_cell({r:intervalo.s.r, c:intervalo.s.c});
    const celula = aba[origem];
    if(!celula) return;
    for(let r=intervalo.s.r; r<=intervalo.e.r; r++)
      for(let c=intervalo.s.c; c<=intervalo.e.c; c++){
        const endereco = XLSX.utils.encode_cell({r, c});
        if(!copia[endereco]) copia[endereco] = celula;
      }
  });
  return copia;
}
function parsePlanejamentoWorkbook(wb, origem){
  if(typeof XLSX === "undefined")
    throw new Error("Biblioteca de Excel não carregou. Verifique a internet e tente de novo.");
  const revisoes = [];
  const assinaturas = new Set();
  (wb.SheetNames||[]).forEach(nomeAba => {
    const aba = expandirMescladas(wb.Sheets[nomeAba]);
    Object.values(aba || {}).forEach(celula => {
      if(celula && typeof celula === "object" && celula.f &&
         (celula.v === undefined || celula.v === "")) celula.v = "__FORMULA_SEM_VALOR__";
    });
    const linhas = XLSX.utils.sheet_to_json(aba, {header:1, raw:true, defval:""});
    const revisao = parsePlanejamentoRows(linhas, origem);
    /* Aba repetida/histórico idêntico não pode multiplicar as quantidades. */
    const assinatura = JSON.stringify([revisao.cargas, revisao.naoReconhecidos]);
    if(revisao.temColunasPedidos && assinaturas.has(assinatura)){
      revisao.cargas = []; revisao.naoReconhecidos = [];
      revisao.avisos = (revisao.avisos||[]).concat(
        "Aba \"" + nomeAba + "\" é idêntica a outra aba já lida e foi ignorada para não duplicar.");
    } else if(revisao.temColunasPedidos){
      assinaturas.add(assinatura);
    }
    /* Fórmula sem valor em cache chega vazia: avisa em vez de sumir. */
    const formulasSemValor = Object.values(aba || {})
      .filter(celula => celula && typeof celula === "object" && celula.f &&
        (celula.v === undefined || celula.v === "")).length;
    if(formulasSemValor && revisao.temColunasPedidos)
      revisao.avisos = (revisao.avisos||[]).concat(
        formulasSemValor + " célula(s) com fórmula sem valor calculado na planilha podem ter ficado de fora. Confira os itens na conferência.");
    revisoes.push(revisao);
  });
  return mesclarRevisoes(revisoes, origem);
}
/* CSV brasileiro costuma vir com ";" e o leitor pode entregar uma coluna só. */
function parseCsvTexto(texto){
  const linhasTexto = String(texto||"").replace(/^\uFEFF/,"").split(/\r?\n/).filter(l => l.trim());
  if(!linhasTexto.length) return [];
  /* O cabeçalho manda: CSV brasileiro usa ";" e as vírgulas dos números
     (1.234,00) não podem virar delimitador. */
  const cabecalho = linhasTexto.find(l => /PEDIDOS|CODIGO|PRODUTO/i.test(l)) || linhasTexto[0];
  const delimitadores = [";", "\t", ","];
  const delimitador = delimitadores
    .map(d => ({ d, n: cabecalho.split(d).length - 1,
                 total: linhasTexto.slice(0,5).reduce((s,l)=>s+l.split(d).length-1,0) }))
    .sort((a,b) => (b.n - a.n) || (b.total - a.total))[0].d;
  return linhasTexto.map(linha => {
    const celulas = []; let atual = "", entreAspas = false;
    for(let i=0;i<linha.length;i++){
      const ch = linha[i];
      if(ch === '"'){
        if(entreAspas && linha[i+1] === '"'){ atual += '"'; i++; }
        else entreAspas = !entreAspas;
      } else if(ch === delimitador && !entreAspas){
        celulas.push(atual.trim()); atual = "";
      } else atual += ch;
    }
    celulas.push(atual.trim());
    return celulas;
  });
}
/* Se o CDN falhou ou ainda não chegou, tenta carregar a biblioteca na hora
   do uso em vez de só dizer "tente de novo" sem mudar nada. */
const BIBLIOTECAS_CDN = {
  xlsx: { global:"XLSX", url:"https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js" },
  exceljs: { global:"ExcelJS", url:"https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js" },
  pdfjs: { global:"pdfjsLib", url:"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js" },
  tesseract: { global:"Tesseract", url:"https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js" },
  sqljs: { global:"initSqlJs",
    url:"https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/sql-wasm.js",
    integrity:"sha384-DJiKBv+LC78e5InEB+MvFIAH079ynMK/ERTtFUCpDzXhH1Bht7aVfpg3yOVsuYl9" }
};
const promessasBiblioteca = {};
function garantirBiblioteca(nome){
  const lib = BIBLIOTECAS_CDN[nome];
  if(!lib || typeof window[lib.global] !== "undefined") return Promise.resolve(true);
  if(promessasBiblioteca[nome]) return promessasBiblioteca[nome];
  promessasBiblioteca[nome] = new Promise(resolve => {
    const script = document.createElement("script");
    script.src = lib.url;
    if(lib.integrity){ script.integrity = lib.integrity; script.crossOrigin = "anonymous"; }
    script.onload = () => resolve(typeof window[lib.global] !== "undefined");
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
    setTimeout(() => resolve(typeof window[lib.global] !== "undefined"), 10000);
  });
  return promessasBiblioteca[nome];
}
async function lerArquivoExcel(arquivo){
  const ehCsv = /\.csv$/i.test(arquivo.name||"") || /csv/.test(arquivo.type||"");
  /* CSV lê pelo parser próprio (UTF-8, ";" brasileiro) e nem precisa da
     biblioteca de Excel — funciona mesmo com o CDN fora do ar. */
  if(ehCsv && arquivo.text){
    const revisaoCsv = parsePlanejamentoRows(
      parseCsvTexto(await arquivo.text()), "planilha CSV (" + arquivo.name + ")");
    if(revisaoCsv.temColunasPedidos) return revisaoCsv;
    if(typeof XLSX === "undefined")
      throw new Error("Não encontrei colunas “PEDIDOS CARGA” nesse CSV. Confira se é o Planejamento Produtivo ou lance o previsto manualmente.");
  }
  if(typeof XLSX === "undefined"){
    await garantirBiblioteca("xlsx");
  }
  if(typeof XLSX === "undefined")
    throw new Error("Biblioteca de Excel não carregou. Verifique a internet e tente de novo, ou lance o previsto manualmente.");
  const buffer = await arquivo.arrayBuffer();
  let wb;
  try{ wb = XLSX.read(buffer, {type:"array"}); }
  catch(err){ throw new Error("Arquivo de planilha inválido ou corrompido. Confira o arquivo ou lance o previsto manualmente."); }
  const temConteudo = (wb.SheetNames||[]).some(nome =>
    Object.keys(wb.Sheets[nome]||{}).some(k => !k.startsWith("!")));
  if(!temConteudo)
    throw new Error("Essa planilha está vazia (arquivo vazio, sem dados). Confira o arquivo ou lance o previsto manualmente.");
  const revisao = parsePlanejamentoWorkbook(wb, "planilha Excel (" + arquivo.name + ")");
  if(!revisao.temColunasPedidos)
    throw new Error("Não encontrei colunas “PEDIDOS CARGA” nessa planilha. Confira se é o Planejamento Produtivo ou lance o previsto manualmente.");
  return revisao;
}
async function lerArquivoPdf(arquivo){
  if(typeof pdfjsLib === "undefined") await garantirBiblioteca("pdfjs");
  if(typeof pdfjsLib === "undefined")
    throw new Error("Leitor de PDF não carregou. Verifique a internet e tente de novo, ou envie foto/lance manualmente.");
  try{
    if(!pdfjsLib.GlobalWorkerOptions.workerSrc)
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const buffer = await arquivo.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({data:buffer}).promise;
    let texto = "";
    const palavras = [];
    let deslocamentoY = 0;
    for(let p=1;p<=pdf.numPages;p++){
      const pagina = await pdf.getPage(p);
      const conteudo = await pagina.getTextContent();
      const linhasMap = {};
      conteudo.items.forEach(item => {
        const y = Math.round(item.transform[5]);
        const chave = Object.keys(linhasMap).find(k => Math.abs(Number(k)-y) <= 2) || String(y);
        if(!linhasMap[chave]) linhasMap[chave] = [];
        linhasMap[chave].push({x:item.transform[4], str:item.str});
        /* Coordenadas do PDF: mesma leitura por colunas da foto.
           Y do PDF cresce para cima; inverte e empilha as páginas. */
        const altura = Math.abs(item.height || item.transform[3] || 10);
        String(item.str||"").split(/\s+/).filter(Boolean).forEach((parte, idx, partes) => {
          const larguraParte = (item.width || 0) / Math.max(1, partes.length);
          palavras.push({ text: parte, bbox: {
            x0: item.transform[4] + idx * larguraParte,
            x1: item.transform[4] + (idx + 1) * larguraParte,
            y0: deslocamentoY - y, y1: deslocamentoY - y + altura } });
        });
      });
      Object.keys(linhasMap).sort((a,b)=>Number(b)-Number(a)).forEach(k => {
        texto += linhasMap[k].sort((a,b)=>a.x-b.x).map(i=>i.str).join(" ") + "\n";
      });
      deslocamentoY += 100000;
    }
    if(texto.replace(/\s/g,"").length < 40)
      throw new Error("sem-texto");
    await aguardarBancoSqlProdutos();
    const revisao = escolherMelhorLeitura(
      palavras.length
        ? parsePlanejamentoPalavras(palavras, "PDF (" + arquivo.name + ")") : null,
      parsePlanejamentoText(texto, "PDF (" + arquivo.name + ")"));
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
  await aguardarBancoSqlProdutos();
  const nome = (arquivo.name||"").toLowerCase();
  try{
    if(arquivo.type && arquivo.type.startsWith("image/")){ await lerFoto(arquivo); return; }
    if(arquivo.type === "application/pdf" || nome.endsWith(".pdf")){
      status.textContent = "Lendo o PDF do planejamento...";
      const revisao = await lerArquivoPdf(arquivo);
      status.textContent = resumoLeitura(revisao, "PDF lido:");
      mostrarRevisao(revisao); return;
    }
    if(/\.(xlsx|xlsm|xlsb|xls|csv|tsv)$/.test(nome) || /spreadsheet|excel|csv/.test(arquivo.type||"")){
      status.textContent = "Lendo a planilha do planejamento...";
      const revisao = await lerArquivoExcel(arquivo);
      status.textContent = resumoLeitura(revisao, "Planilha lida:");
      mostrarRevisao(revisao); return;
    }
    status.textContent = "Formato não reconhecido. Envie foto, PDF ou planilha Excel (.xlsx, .xls, .csv) do planejamento.";
  }catch(err){
    status.textContent = err.message || "Não consegui ler esse arquivo. Tente foto ou lançamento manual.";
  }
}
function criarCargasDoPlanejamento(revisao){
  /* Reimportar o mesmo planejamento não cria Carga 1 paralela em silêncio. */
  const assinatura = (numero, itens) => numero + "|" + Object.entries(itens)
    .filter(([,q]) => Number(q) > 0).sort().map(([p,q]) => p + "=" + Number(q)).join(";");
  const jaExiste = (revisao.cargas||[]).some(cg => estado.cargas.some(c =>
    c.status !== "finalizada" &&
    assinatura(c.numero, c.previsto) === assinatura(cg.numero, cg.itens)));
  if(jaExiste && !confirm("Já existe carga aberta com os mesmos previstos deste planejamento. " +
    "Criar outra(s) carga(s) igual(is) mesmo assim?")) return [];
  const grupoId = novoId();
  const criadas = revisao.cargas
    .filter(c => Object.values(c.itens).some(v => Number(v) > 0))
    .sort((a,b)=>a.numero-b.numero)
    .map(c => {
      const previsto = {};
      Object.entries(c.itens).forEach(([p,q])=>{
        if(Number(q)>0){
          const canonico = produtoCanonico(p);
          previsto[canonico] = (previsto[canonico]||0) + Number(q);
        }
      });
      return novaCarga({ grupoId, ordem:c.numero, numero:c.numero,
        rotulo:"Carga " + c.numero, previsto, destino:"" });
    });
  criadas.forEach(c => estado.cargas.push(c));
  if(criadas.length) estado.selecionadaId = criadas[0].id;
  salvar();
  return criadas;
}

/* ---------- Relatório Excel (dados) ---------- */
function celulaTexto(v){
  const t = textoSeguro(v);
  return t.length > 32000 ? t.slice(0, 32000) + "…" : t;
}
function dadosExcel(c){
  const quantidades = [
    ["RELATORIO DE CARGA","","","","","","","",""],
    ["carga", celulaTexto(c.rotulo), "placa", celulaTexto(c.placa), "motorista", celulaTexto(c.motorista), "destino", celulaTexto(c.destino), ""],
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
    incidentes.push([celulaTexto(i.descricao), celulaTexto(i.perdas), i.hora||fmtDataHora(i.em),
      celulaTexto(i.responsavel), celulaTexto(i.setor), celulaTexto(c.rotulo), celulaTexto(c.placa)]);
  });
  return { quantidades, pesos, incidentes };
}
function nomeArquivoExcel(c){
  let d = new Date(c.criadoEm || Date.now());
  if(isNaN(d.getTime())) d = new Date();
  const dd = String(d.getDate()).padStart(2,"0"), mm = String(d.getMonth()+1).padStart(2,"0");
  const limpo = v => textoSeguro(v).normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/[^A-Za-z0-9]+/g,"").slice(0, 40);
  return "Relatorio_de_Carga_" + dd + "." + mm + "." + d.getFullYear() + "_" +
    (limpo(c.rotulo) || "Carga") + (limpo(c.placa) ? "_" + limpo(c.placa) : "") + ".xlsx";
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
      cell.value = typeof valor === "string" ? celulaTexto(valor) : valor;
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
  if(typeof ExcelJS === "undefined") await garantirBiblioteca("exceljs");
  try{
    const wb = await gerarRelatorioExcelJS(c);
    const buffer = await wb.xlsx.writeBuffer();
    return { dados:buffer, nome:nomeArquivoExcel(c), estilizado:true };
  }catch(err){
    if(typeof XLSX === "undefined") await garantirBiblioteca("xlsx");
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
      const detalhe = lista.length <= 30
        ? " (" + lista.map(r=>Number(r.peso).toLocaleString("pt-BR",{minimumFractionDigits:3})).join("; ") + ")"
        : " (peso caixa a caixa no Excel)";
      linhas.push("- " + p.nome + ": " + lista.length + " cx pesadas, " + fmtKg(total) + detalhe);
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
  document.querySelectorAll("#nav-abas button").forEach(b => {
    b.classList.toggle("ativa", b.dataset.aba === nome);
    if(b.dataset.aba === nome) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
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
  /* Re-render nao pode roubar o foco de quem esta lancando pelo teclado. */
  const ativo = document.activeElement;
  const chaveFoco = ativo && ativo.dataset
    ? ["mais","menos","qtd","adicionarPeso","removerPeso","corrigirPeso","carga"]
        .map(k => ativo.dataset[k] !== undefined ? [k, ativo.dataset[k]] : null).find(Boolean)
    : null;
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
    $("btn-baixar-excel").disabled = true; $("btn-compartilhar").disabled = true;
    $("btn-manual-previsto").disabled = true;
    $("link-whatsapp").removeAttribute("href"); $("link-email").removeAttribute("href");
    $("link-whatsapp").setAttribute("aria-disabled","true");
    $("link-email").setAttribute("aria-disabled","true");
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
      (b?" bloqueada":"") + (x.status==="finalizada"?" finalizada":"") + '" data-carga="' + esc(x.id) + '">' +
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
  $("barra-progresso-wrap").setAttribute("aria-valuenow",
    String(t.previsto ? Math.round(Math.min(100, t.carregado/t.previsto*100)) : 0));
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

  $("btn-baixar-excel").disabled = false; $("btn-compartilhar").disabled = false;
  $("btn-manual-previsto").disabled = !lancavel;
  $("link-whatsapp").removeAttribute("aria-disabled");
  $("link-email").removeAttribute("aria-disabled");
  const abaVisivel = document.querySelector("section.aba:not([hidden])");
  if(abaVisivel){
    const nomeAba = abaVisivel.id.replace("aba-", "");
    document.querySelectorAll("#nav-abas button").forEach(b => {
      if(b.dataset.aba === nomeAba) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
  }
  renderProdutos(c, lancavel);
  renderPesos(c, lancavel);
  renderIncidentes(c, lancavel);
  renderRelatorio(c);
  if(chaveFoco){
    const attr = "data-" + chaveFoco[0].replace(/[A-Z]/g, m => "-" + m.toLowerCase());
    const valorAttr = String(chaveFoco[1]).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    const alvo = document.querySelector("[" + attr + '="' + valorAttr + '"]');
    if(alvo && !alvo.disabled) alvo.focus();
  }
}
function renderProdutos(c, lancavel){
  const busca = normalizar($("busca-produto").value || "");
  const soPrevistos = $("check-so-previstos").checked;
  const lista = PRODUTOS_ORDENADOS.filter(p => {
    if(busca){
      const codigo = codigoDoProduto(p) || "";
      const aliases = ALIAS_POR_CANONICO[p] || [];
      const achou = normalizar(p).includes(busca) || codigo.includes(busca) ||
        aliases.some(a => normalizar(a).includes(busca));
      if(!achou) return false;
    }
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
      ? '<button type="button" class="btn btn-secundario" data-ir-pesos="' + esc(variavel.nome) + '">⚖️ ' + carr + " cx<br>pesar</button>"
      : '<div class="stepper"><button type="button" data-menos="' + esc(p) + '" ' + (lancavel?"":"disabled") + ' aria-label="Diminuir caixas de ' + esc(p) + '">−</button>' +
        '<input type="number" min="0" step="1" inputmode="numeric" value="' + carr + '" data-qtd="' + esc(p) + '" ' + (lancavel?"":"disabled") + ' aria-label="Caixas de ' + esc(p) + '">' +
        '<button type="button" class="mais" data-mais="' + esc(p) + '" ' + (lancavel?"":"disabled") + ' aria-label="Aumentar caixas de ' + esc(p) + '">+</button></div>';
    return cabecalho + '<div class="produto"><div class="produto-info"><div class="produto-nome">' + esc(p) +
      '</div><div class="produto-sub">' + sub + "</div></div>" + controle + "</div>";
  }).join("") : '<p class="vazio">Nenhum produto encontrado.</p>';

  document.querySelectorAll("[data-mais]").forEach(b => b.addEventListener("click", () => alterarQtd(b.dataset.mais, 1)));
  document.querySelectorAll("[data-menos]").forEach(b => b.addEventListener("click", () => alterarQtd(b.dataset.menos, -1)));
  document.querySelectorAll("[data-qtd]").forEach(inp => inp.addEventListener("change", () => {
    const c2 = cargaSelecionada(); if(!podeLancar(c2)) return render();
    if(inp.value.trim() === "") return render(); /* limpar p/ redigitar nao zera */
    c2.carregado[inp.dataset.qtd] = Math.min(1000000, Math.max(0, Math.floor(Number(inp.value)||0)));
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
  const digitados = {};
  document.querySelectorAll("[data-peso-input]").forEach(inp => {
    if(inp.value) digitados[inp.dataset.pesoInput] = inp.value;
  });
  $("lista-pesos").innerHTML = PESOS_VARIAVEIS_ORDENADOS.map(p => {
    const lista = c.pesos[p.nome] || [];
    const total = lista.reduce((s,r)=>s+Number(r.peso||0),0);
    const media = lista.length ? total/lista.length : 0;
    const prev = Number(c.previsto[p.catalogo]||0);
    const itens = lista.map((r,i) =>
      '<li><span class="peso-valor">Cx ' + (i+1) + ": " + fmtKg(r.peso) + '</span>' +
      '<span class="peso-meta">' + fmtDataHora(r.em) + (r.responsavel ? " · " + esc(r.responsavel) : "") + "</span>" +
      '<button type="button" class="btn-mini" data-corrigir-peso="' + esc(p.nome) + "|" + i + '" ' + (lancavel?"":"disabled") + ' aria-label="Corrigir peso da caixa ' + (i+1) + " de " + esc(p.nome) + '">Corrigir</button>' +
      '<button type="button" class="btn-mini perigo" data-remover-peso="' + esc(p.nome) + "|" + i + '" ' + (lancavel?"":"disabled") + ' aria-label="Remover caixa ' + (i+1) + " de " + esc(p.nome) + '">Remover</button></li>' 
    ).join("");
    return '<div class="peso-produto"><h3>' + esc(p.nome) + '</h3>' +
      '<p class="meta">Código ' + p.codigo + (prev ? " · Previsto " + prev + " cx · Falta " + Math.max(0, prev-lista.length) + " cx" : "") + "</p>" +
      "<p><strong>" + lista.length + " caixa(s) pesada(s)</strong> · Total <strong>" + fmtKg(total) + "</strong>" +
      (lista.length ? " · Média " + fmtKg(media) : "") + "</p>" +
      '<div class="peso-linha"><input type="text" inputmode="decimal" autocomplete="off" placeholder="Peso da caixa (kg) Ex.: 13,250" data-peso-input="' + esc(p.nome) + '" ' + (lancavel?"":"disabled") + ' aria-label="Peso da caixa de ' + esc(p.nome) + '">' +
      '<button type="button" class="btn btn-primario" data-adicionar-peso="' + esc(p.nome) + '" ' + (lancavel?"":"disabled") + ">+ Adicionar caixa</button></div>" +
      (lista.length ? '<ul class="lista-pesos">' + itens + "</ul>" : '<p class="meta">Nenhuma caixa pesada ainda nesta carga.</p>') +
      "</div>";
  }).join("");

  document.querySelectorAll("[data-peso-input]").forEach(inp => {
    if(digitados[inp.dataset.pesoInput]) inp.value = digitados[inp.dataset.pesoInput];
  });
  document.querySelectorAll("[data-adicionar-peso]").forEach(b => b.addEventListener("click", () => {
    const nome = b.dataset.adicionarPeso;
    const produto = PESOS_VARIAVEIS.find(p => p.nome === nome);
    const inp = document.querySelector('[data-peso-input="' + CSS.escape(nome) + '"]');
    const c2 = cargaSelecionada();
    if(!podeLancar(c2)){ toast("Esta carga está bloqueada ou finalizada."); return; }
    const reg = adicionarPeso(c2, produto, inp.value);
    if(!reg){ toast("Digite um peso válido em kg (até " + PESO_MAXIMO_CAIXA_KG + " kg por caixa)."); inp.focus(); return; }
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
    const peso = pesoValido(novo);
    if(peso === null){ toast("Peso inválido (use até " + PESO_MAXIMO_CAIXA_KG + " kg por caixa)."); return; }
    reg.peso = peso; reg.corrigidoEm = agoraISO(); c2.atualizadoEm = agoraISO();
    salvar(); render(); mostrarAba("pesos"); toast("Peso corrigido para " + fmtKg(peso));
  }));
}
function renderIncidentes(c, lancavel){
  if(!$("inc-responsavel").value) $("inc-responsavel").value = estado.responsavel || "";
  $("btn-incidente").disabled = !lancavel;
  ["inc-hora","inc-responsavel","inc-descricao","inc-perdas","inc-setor"]
    .forEach(id => { $(id).disabled = !lancavel; });
  $("lista-incidentes").innerHTML = (c.incidentes||[]).length ? c.incidentes.map(i =>
    '<div class="incidente"><p><strong>' + esc(i.descricao||"Incidente") + "</strong></p>" +
    "<p>Hora: " + esc(i.hora||fmtDataHora(i.em)) + " · Responsável: " + esc(i.responsavel||"-") +
    " · Setor: " + esc(i.setor||"-") + "</p><p>Perdas/danos: " + esc(i.perdas||"-") + "</p>" +
    '<button type="button" class="btn-mini perigo" data-excluir-incidente="' + esc(i.id) + '" ' +
    (lancavel ? "" : "disabled") + ' aria-label="Excluir incidente das ' +
    esc(i.hora||fmtDataHora(i.em)) + '">Excluir incidente</button></div>'
  ).join("") : '<p class="vazio">Nenhum incidente nesta carga.</p>';
  document.querySelectorAll("[data-excluir-incidente]").forEach(b =>
    b.addEventListener("click", () => {
      const c2 = cargaSelecionada();
      if(!podeLancar(c2)) return;
      const idx = c2.incidentes.findIndex(i => i.id === b.dataset.excluirIncidente);
      if(idx < 0) return;
      const i = c2.incidentes[idx];
      if(!confirm("Excluir este incidente?\n\n" + (i.hora || fmtDataHora(i.em)) +
        (i.descricao ? " — " + i.descricao : "") +
        (i.perdas ? "\nPerdas/danos: " + i.perdas : "") +
        "\n\nEle sai também do relatório.")) return;
      c2.incidentes.splice(idx, 1);
      c2.atualizadoEm = agoraISO(); salvar(); render();
      toast("Incidente excluído.");
    }));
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
      '<div class="linha-botoes"><button type="button" class="btn btn-secundario" data-reabrir="' + esc(x.id) + '">' +
      (x.status==="finalizada" ? "Reabrir carga" : "Abrir carga") + "</button>" +
      '<button type="button" class="btn btn-secundario" data-excel="' + esc(x.id) + '">Baixar Excel</button>' +
      '<button type="button" class="btn btn-secundario btn-excluir-historico" data-excluir="' + esc(x.id) + '">🗑️ Excluir carga</button></div></div>';
  }).join("");
  document.querySelectorAll("[data-reabrir]").forEach(b => b.addEventListener("click", () => {
    const x = estado.cargas.find(y => y.id === b.dataset.reabrir);
    if(x && x.status === "finalizada"){
      const posteriorLancada = estado.cargas.some(y => y.grupoId === x.grupoId &&
        y.ordem > x.ordem && totais(y).carregado > 0);
      const aviso = posteriorLancada
        ? "\n\nAtenção: carga posterior já tem lançamentos e volta a ficar bloqueada até esta completar ou finalizar de novo."
        : "";
      if(!confirm("Reabrir a " + x.rotulo + " para novos lançamentos?" + aviso)) return;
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
  const opcoesProduto = selecionado =>
    '<option value="">Ignorar este item</option>' +
    PRODUTOS_ORDENADOS.map(p => '<option value="' + esc(p) + '"' +
      (p === selecionado ? " selected" : "") + '>' + esc(p) + "</option>").join("");
  const blocoNaoRec = naoRec.length
    ? '<div class="revisao-carga"><h3>Itens para conferir</h3>' +
      '<p class="meta">Produto já vem selecionado quando o código foi reconhecido no banco de produtos. Confira/digite as quantidades ou deixe em “Ignorar este item”.</p>' +
      naoRec.map((item,i) =>
        '<div class="revisao-linha"><span>' + esc((item.codigo?item.codigo+" ":"") + item.produto) +
        (item.semQuantidades
          ? " — sem quantidades lidas" +
            ((item.numerosLidos||[]).length
              ? " (números lidos na linha: " + item.numerosLidos.join(", ") + ")"
              : "") +
            ": digite a quantidade pedida em cada carga"
          : "") +
        (Object.entries(item.valores||{}).length
          ? Object.entries(item.valores).sort((a,b)=>a[0]-b[0]).map(([n,q]) =>
              ' Carga ' + n + ': <input type="number" min="0" step="1" inputmode="numeric" value="' + q +
              '" data-nao-reconhecido-qtd="' + i + "|" + n +
              '" aria-label="Quantidade de ' + esc(item.produto) + ' na Carga ' + n + '"> cx').join("")
          : " — sem quantidades lidas (confira a foto/arquivo e lance manualmente se for item real)") + "</span>" +
        '<select data-nao-reconhecido="' + i + '" aria-label="Produto correspondente">' +
        opcoesProduto(item.produtoCatalogo || "") + "</select></div>"
      ).join("") + "</div>"
    : "";
  const avisos = (revisao && revisao.avisos) || [];
  const blocoAvisos = avisos.length
    ? '<div class="revisao-carga"><h3>Avisos da leitura</h3>' +
      avisos.map(a => '<p class="meta">⚠️ ' + esc(a) + "</p>").join("") + "</div>"
    : "";
  caixa.innerHTML = "<h3>Confira antes de aplicar</h3>" +
    (revisao.avisoQualidade
      ? '<p class="aviso-bloqueio">⚠️ ' + esc(revisao.avisoQualidade) + "</p>"
      : "") +
    '<p class="meta">Origem: ' + esc(revisao.origem||"foto/texto") +
    '. Só foram lidas as colunas PEDIDOS CARGA. Corrija qualquer valor (0 remove o item). Cada carga vira um carregamento separado, sem reaproveitar saldo.</p>' +
    revisao.cargas.map((cg,ci) =>
      '<div class="revisao-carga"><h3>Carga ' + cg.numero + "</h3>" +
      Object.entries(cg.itens).sort((a,b) => compararProdutos(a[0], b[0])).map(([p,q]) => {
        /* Valor com leitura incerta vem marcado: conferir/digitar antes de aplicar. */
        const suspeito = (revisao.suspeitos || []).find(
          s => s.numero === cg.numero && s.produto === p);
        return '<div class="revisao-linha"><span>' + esc(p) +
          (suspeito ? ' <span class="revisao-suspeito" title="' +
            esc(suspeito.motivo) + '">⚠️ conferir</span>' : "") + '</span>' +
          '<input type="number" min="0" step="1" inputmode="numeric" value="' + q +
          (suspeito ? '" class="suspeito' : "") +
          '" data-revisao="' + ci + "|" + esc(p) + '" aria-label="Previsto de ' + esc(p) + ' na Carga ' + cg.numero + '"> cx</div>';
      }).join("") + "</div>"
    ).join("") + blocoAvisos + blocoNaoRec +
    '<button id="btn-aplicar-revisao" class="btn btn-primario btn-grande" type="button">Aplicar e criar carga(s)</button>' +
    '<button id="btn-cancelar-revisao" class="btn btn-secundario btn-grande" type="button">Cancelar</button>';
  $("btn-aplicar-revisao").addEventListener("click", () => {
    if(!revisaoPendente) return;
    /* Valor vazio/inválido não apaga item nem a revisão: corrige e reaplica. */
    let invalido = null;
    document.querySelectorAll("[data-revisao], [data-nao-reconhecido-qtd]").forEach(inp => {
      if(!invalido && (inp.value.trim() === "" || !(Number(inp.value) >= 0))) invalido = inp;
    });
    if(invalido){
      toast("Quantidade inválida na conferência. Corrija o valor destacado (0 remove o item).");
      invalido.focus(); if(invalido.select) invalido.select();
      return;
    }
    const revisao = JSON.parse(JSON.stringify(revisaoPendente));
    document.querySelectorAll("[data-revisao]").forEach(inp => {
      const corte = inp.dataset.revisao.indexOf("|");
      const ci = Number(inp.dataset.revisao.slice(0,corte));
      const produto = inp.dataset.revisao.slice(corte+1);
      revisao.cargas[ci].itens[produto] =
        Math.min(1000000, Math.floor(Number(inp.value)));
    });
    document.querySelectorAll("[data-nao-reconhecido-qtd]").forEach(inp => {
      const [i, numero] = inp.dataset.naoReconhecidoQtd.split("|");
      const item = (revisao.naoReconhecidos||[])[Number(i)];
      if(item) item.valores[numero] = Math.min(1000000, Math.floor(Number(inp.value)));
    });
    document.querySelectorAll("[data-nao-reconhecido]").forEach(sel => {
      const item = (revisao.naoReconhecidos||[])[Number(sel.dataset.naoReconhecido)];
      if(!item || !sel.value) return;
      Object.entries(item.valores).forEach(([numero,qtd]) => {
        if(!(Number(qtd) > 0)) return;
        let cg = revisao.cargas.find(x => x.numero === Number(numero));
        if(!cg){ cg = {numero:Number(numero), itens:{}}; revisao.cargas.push(cg); }
        cg.itens[sel.value] = (cg.itens[sel.value]||0) + Number(qtd||0);
      });
    });
    revisao.cargas.sort((a,b)=>a.numero-b.numero);
    revisao.cargas = revisao.cargas.filter(cg =>
      Object.values(cg.itens).some(q => Number(q) > 0));
    if(!revisao.cargas.length){
      toast("Nenhuma quantidade maior que zero para aplicar. Confira os valores.");
      return;
    }
    /* Reimportar o mesmo planejamento não pode criar Carga 1 paralela
       lançável em silêncio. */
    const criadas = criarCargasDoPlanejamento(revisao);
    if(!criadas.length){ toast("Importação cancelada: já existe carga igual aberta."); return; }
    revisaoPendente = null; caixa.innerHTML = "";
    render(); mostrarAba("carga");
    toast(criadas.length + " carga(s) criada(s) a partir do planejamento.");
  });
  $("btn-cancelar-revisao").addEventListener("click", () => {
    revisaoPendente = null; caixa.innerHTML = ""; toast("Leitura cancelada.");
  });
  if(caixa.scrollIntoView) caixa.scrollIntoView({behavior:"smooth"});
}
/* Foto: amplia/reduz para uma largura legível, converte para tons de cinza
   com contraste esticado e lê em faixas horizontais (o planejamento tem
   tabelas empilhadas; foto inteira de uma vez corta/junta linhas no OCR). */
async function prepararCanvasFoto(arquivo){
  let fonte = null, largura = 0, altura = 0, url = null;
  if(typeof createImageBitmap === "function"){
    try{
      fonte = await createImageBitmap(arquivo, { imageOrientation: "from-image" });
    }catch(err){ fonte = null; }
  }
  if(!fonte){
    url = URL.createObjectURL(arquivo);
    fonte = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }
  largura = fonte.width || fonte.naturalWidth;
  altura = fonte.height || fonte.naturalHeight;
  if(!largura || !altura) throw new Error("imagem sem dimensões");
  /* Upscale maior: na foto real (1575px) os dígitos de 4 casas saíam
     truncados ("1563" -> "156"). Alvo ~3200px de largura ajuda o OCR a
     separar cada dígito; o teto de pixels evita travar o celular. */
  let escala = 1;
  if(largura < 3200) escala = Math.min(3, 3200 / largura);
  if(largura * altura * escala * escala > 16000000)
    escala = Math.sqrt(16000000 / (largura * altura));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(largura * escala);
  canvas.height = Math.round(altura * escala);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(fonte, 0, 0, canvas.width, canvas.height);
  if(url) URL.revokeObjectURL(url);
  if(fonte.close) fonte.close();
  const imagem = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const dados = imagem.data;
  const histograma = new Array(256).fill(0);
  for(let i=0;i<dados.length;i+=16){
    const cinza = Math.round(0.299*dados[i] + 0.587*dados[i+1] + 0.114*dados[i+2]);
    histograma[cinza]++;
  }
  const totalAmostras = dados.length / 16;
  let minimo = 0, maximo = 255, acumulado = 0;
  for(let v=0;v<256;v++){ acumulado += histograma[v]; if(acumulado >= totalAmostras*0.01){ minimo = v; break; } }
  acumulado = 0;
  for(let v=255;v>=0;v--){ acumulado += histograma[v]; if(acumulado >= totalAmostras*0.01){ maximo = v; break; } }
  const faixa = Math.max(1, maximo - minimo);
  for(let i=0;i<dados.length;i+=4){
    let cinza = 0.299*dados[i] + 0.587*dados[i+1] + 0.114*dados[i+2];
    cinza = Math.max(0, Math.min(255, (cinza - minimo) * 255 / faixa));
    dados[i] = dados[i+1] = dados[i+2] = cinza;
  }
  ctx.putImageData(imagem, 0, 0);
  /* Base em tons de cinza SEM curva: as variantes de pré-processamento
     da votação derivam daqui (curva S, binarização adaptativa). */
  return canvas;
}
/* Deriva uma variante da base sem destruir a base. "curva" = curva S
   suave da leitura atual (escurece o traço, clareia célula colorida,
   sem binarizar — o cabeçalho precisa continuar legível para as
   âncoras). "cinza" devolve a própria base (quem recorta copia). */
function derivarCanvasVariante(base, variante){
  if(variante === "cinza") return base;
  const canvas = document.createElement("canvas");
  canvas.width = base.width; canvas.height = base.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(base, 0, 0);
  if(variante !== "curva") return canvas;
  const imagem = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const dados = imagem.data;
  for(let i=0;i<dados.length;i+=4){
    const cinza = Math.max(0, Math.min(255, 128 + (dados[i] - 128) * 1.22));
    dados[i] = dados[i+1] = dados[i+2] = cinza;
  }
  ctx.putImageData(imagem, 0, 0);
  return canvas;
}
/* Binarização adaptativa (média local via imagem integral): célula
   colorida vira fundo branco e o dígito preto continua preto mesmo com
   sombra/reflexo desigual — onde o limiar global (Otsu) apaga dígito
   em célula escura ou funde fundo em célula clara. Offset alto para
   não engrossar grade/traço até fundir dígitos vizinhos. */
function binarizarAdaptativo(canvas){
  const largura = canvas.width, altura = canvas.height;
  if(!largura || !altura) return canvas;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const imagem = ctx.getImageData(0, 0, largura, altura);
  const dados = imagem.data;
  const integral = new Uint32Array((largura + 1) * (altura + 1));
  for(let y=0;y<altura;y++){
    let somaLinha = 0;
    const baseDados = y * largura * 4;
    const baseInt = (y + 1) * (largura + 1);
    const baseIntAcima = y * (largura + 1);
    for(let x=0;x<largura;x++){
      somaLinha += dados[baseDados + x * 4];
      integral[baseInt + x + 1] = integral[baseIntAcima + x + 1] + somaLinha;
    }
  }
  const raio = Math.max(14, Math.min(40, Math.round(largura / 55)));
  const offset = 22;
  for(let y=0;y<altura;y++){
    const y0 = Math.max(0, y - raio), y1 = Math.min(altura - 1, y + raio);
    const baseDados = y * largura * 4;
    for(let x=0;x<largura;x++){
      const x0 = Math.max(0, x - raio), x1 = Math.min(largura - 1, x + raio);
      const soma = integral[(y1+1)*(largura+1) + x1+1] -
        integral[y0*(largura+1) + x1+1] -
        integral[(y1+1)*(largura+1) + x0] +
        integral[y0*(largura+1) + x0];
      const media = soma / ((x1 - x0 + 1) * (y1 - y0 + 1));
      const i = baseDados + x * 4;
      const valor = dados[i] < media - offset ? 0 : 255;
      dados[i] = dados[i+1] = dados[i+2] = valor;
    }
  }
  ctx.putImageData(imagem, 0, 0);
  return canvas;
}
function faixasDoCanvas(canvas){
  const proporcao = canvas.height / canvas.width;
  const qtdFaixas = proporcao > 0.85 ? 3 : (proporcao > 0.55 ? 2 : 1);
  if(qtdFaixas === 1) return [{ canvas, y:0 }];
  const alturaFaixa = Math.ceil(canvas.height / qtdFaixas);
  /* Sobreposição maior: linha na borda da faixa era lida cortada nas duas.
     Palavra duplicada da sobreposição é deduplicada no parser. */
  const sobreposicao = Math.round(alturaFaixa * 0.14);
  const faixas = [];
  for(let i=0;i<qtdFaixas;i++){
    const y = Math.max(0, i * alturaFaixa - (i ? sobreposicao : 0));
    const altura = Math.min(canvas.height - y,
      alturaFaixa + (i ? sobreposicao : 0) + (i < qtdFaixas-1 ? sobreposicao : 0));
    const faixa = document.createElement("canvas");
    faixa.width = canvas.width; faixa.height = altura;
    faixa.getContext("2d").drawImage(canvas, 0, y, canvas.width, altura,
      0, 0, canvas.width, altura);
    /* y = origem da faixa na foto inteira: as palavras do OCR voltam para
       a coordenada global e as colunas alinham entre faixas. */
    faixas.push({ canvas: faixa, y });
  }
  return faixas;
}
/* Segunda passada de OCR só na região numérica (ESTOQUE..FALTA), com
   whitelist de dígitos: na foto real a primeira passada cortava dígitos
   ("1563" -> "156", "1451" -> "a15"). Recorte ampliado + só dígitos lê a
   quantidade sem confundir com letra. Devolve palavras já na coordenada
   global da foto; qualquer falha devolve [] e vale a primeira passada. */
async function segundaPassadaNumeros(canvas, worker, geometria, status, opcoes){
  const o = opcoes || {};
  const tabelas = (geometria && geometria.tabelas) || [];
  const centros = tabelas.flatMap(t => t.centros || []);
  const espacamento = Math.max(...tabelas.map(t => t.espacamento || 0), 40);
  if(!centros.length) return [];
  /* Só a faixa PEDIDOS: incluir FABRICA/ESTOQUE/FALTA no recorte fazia o
     OCR de dígitos fundir números vizinhos (ex.: "53750"). */
  const x0 = Math.max(0, Math.floor(Math.min(...centros) - espacamento * 0.55));
  const x1 = Math.min(canvas.width,
    Math.ceil(Math.max(...centros) + espacamento * 0.55));
  if(x1 - x0 < 80) return [];
  /* Escala menor que a da iteração anterior (1,5): agora são DUAS
     passadas numéricas votando, e o tempo no celular importa. A base
     já vem ampliada ~2x, então 1,25 aqui = ~2,5x a foto original. */
  const escala = Math.min(o.escalaMax || 1.25, 2400 / (x1 - x0));
  const recorte = document.createElement("canvas");
  recorte.width = Math.round((x1 - x0) * escala);
  recorte.height = Math.round(canvas.height * escala);
  const ctx = recorte.getContext("2d", { willReadFrequently: true });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(canvas, x0, 0, x1 - x0, canvas.height,
    0, 0, recorte.width, recorte.height);
  if(o.variante === "adaptativa") binarizarAdaptativo(recorte);
  await worker.setParameters({
    tessedit_pageseg_mode: "6",
    preserve_interword_spaces: "1",
    user_defined_dpi: "300",
    tessedit_char_whitelist: "0123456789-()"
  });
  try{
    const faixas = faixasDoCanvas(recorte);
    const palavras = [];
    for(let i = 0; i < faixas.length; i++){
      status.textContent = (o.rotulo || "Conferindo os números das colunas") +
        (faixas.length > 1
          ? " (parte " + (i + 1) + " de " + faixas.length + ")" : "") + "...";
      const resultado = await worker.recognize(faixas[i].canvas);
      const dados = (resultado && resultado.data) || {};
      (dados.words || []).forEach(w => {
        if(!w || !w.bbox || tokenNumero(w.text) === null) return;
        if((w.bbox.x1 - w.bbox.x0) / escala > espacamento * 0.95) return;
        palavras.push({ text: w.text, confidence: w.confidence, bbox: {
          x0: w.bbox.x0 / escala + x0, x1: w.bbox.x1 / escala + x0,
          y0: (w.bbox.y0 + faixas[i].y) / escala,
          y1: (w.bbox.y1 + faixas[i].y) / escala } });
      });
    }
    return palavras;
  }finally{
    await worker.setParameters({ tessedit_char_whitelist: "" });
  }
}
async function lerFoto(arquivo){
  const status = $("ocr-status");
  if(typeof Tesseract === "undefined") await garantirBiblioteca("tesseract");
  if(typeof Tesseract === "undefined"){
    status.textContent = "A leitura de foto precisa de internet para carregar o leitor (OCR). Verifique a conexão ou lance o previsto manualmente.";
    return;
  }
  status.textContent = "Preparando a foto para leitura...";
  let worker = null;
  try{
    let texto = "";
    let palavras = [];
    let canvasBase = null;
    const inicioLeitura = Date.now();
    try{
      canvasBase = await prepararCanvasFoto(arquivo);
      /* Leitura 1 (atual): foto inteira, cinza + curva S. */
      const canvas = derivarCanvasVariante(canvasBase, "curva");
      const faixas = faixasDoCanvas(canvas);
      worker = await Tesseract.createWorker("por", 1, {
        logger: m => {
          if(m && m.status === "recognizing text" && typeof m.progress === "number")
            status.textContent = "Lendo a foto... " + Math.round(m.progress * 100) + "%";
        }
      });
      /* PSM 6 = bloco uniforme de texto (tabela); o padrão corta/junta
         linhas. DPI 300 casa com o upscale para ~3200px de largura. */
      await worker.setParameters({
        tessedit_pageseg_mode: "6",
        preserve_interword_spaces: "1",
        user_defined_dpi: "300"
      });
      const textos = [];
      for(let i=0;i<faixas.length;i++){
        status.textContent = "Lendo a foto" +
          (faixas.length > 1 ? " (parte " + (i+1) + " de " + faixas.length + ")" : "") + "...";
        const resultado = await worker.recognize(faixas[i].canvas);
        const dados = (resultado && resultado.data) || {};
        textos.push(dados.text || "");
        /* Palavras com bbox e confiança: quantidade vai para a coluna pela
           posição X; confiança baixa marca o valor para conferir. */
        (dados.words || []).forEach(w => {
          if(w && w.bbox) palavras.push({ text: w.text,
            confidence: w.confidence, bbox: {
            x0: w.bbox.x0, x1: w.bbox.x1,
            y0: w.bbox.y0 + faixas[i].y, y1: w.bbox.y1 + faixas[i].y } });
        });
      }
      texto = textos.join("\n");
    }catch(errPreparo){
      const resultado = await Tesseract.recognize(arquivo, "por");
      const dados = (resultado && resultado.data) || {};
      texto = dados.text || "";
      palavras = (dados.words || []).filter(w => w && w.bbox);
    }
    await aguardarBancoSqlProdutos();
    let revisaoCoord = palavras.length
      ? parsePlanejamentoPalavras(palavras, "foto do planejamento") : null;
    /* Leituras 2 e 3 só nos números, com pré-processamentos diferentes
       (binarização adaptativa; cinza sem curva), usando a geometria da
       leitura 1: substituem as palavras numéricas da faixa Pedidos e
       relêem. As três leituras VOTAM por produto+carga
       (votarLeiturasFoto): concordância de 2+ é confiante, divergência
       e item de uma leitura só entram marcados ⚠️. */
    if(revisaoCoord && revisaoCoord.geometria && canvasBase && worker){
      const revisoes = [revisaoCoord];
      const geo = revisaoCoord.geometria;
      const espacamento = Math.max(
        ...geo.tabelas.map(t => t.espacamento || 0), 40);
      const centrosGeo = geo.tabelas.flatMap(t => t.centros || []);
      const xMin = Math.min(...centrosGeo) - espacamento * 0.55;
      const xMax = Math.max(...centrosGeo) + espacamento * 0.55;
      const base = palavras.filter(p => {
        const cx = (p.bbox.x0 + p.bbox.x1) / 2;
        return !(tokenNumero(p.text) !== null && cx >= xMin && cx <= xMax);
      });
      const variantes = [
        { variante:"adaptativa",
          rotulo:"Conferindo os números (leitura 2 de 3, binarização)" },
        { variante:"cinza",
          rotulo:"Conferindo os números (leitura 3 de 3, tons de cinza)" }
      ];
      for(const opcoes of variantes){
        /* Teto de tempo: aparelho lento não pode ficar preso no OCR.
           Se as leituras já passaram de ~60s, a terceira é pulada e a
           votação vale com as leituras feitas (avisado na conferência). */
        if(revisoes.length >= 2 && Date.now() - inicioLeitura > 60000){
          revisaoCoord.avisos = (revisaoCoord.avisos || []).concat(
            "A leitura demorou neste aparelho e a terceira conferência " +
            "dos números foi pulada; a votação valeu com " +
            revisoes.length + " leituras.");
          break;
        }
        try{
          const palavrasNum = await segundaPassadaNumeros(
            canvasBase, worker, geo, status, opcoes);
          if(!palavrasNum.length) continue;
          const revisaoX = parsePlanejamentoPalavras(
            base.concat(palavrasNum), "foto do planejamento");
          const itensX = (revisaoX.cargas || []).reduce(
            (s,c) => s + Object.keys(c.itens).length, 0);
          if(itensX > 0) revisoes.push(revisaoX);
        }catch(errPassada){ /* votação vale com as leituras que deram */ }
      }
      if(revisoes.length > 1)
        revisaoCoord = votarLeiturasFoto(revisoes, "foto do planejamento");
      canvasBase.width = 0; canvasBase.height = 0;
    }
    const revisao = escolherMelhorLeitura(revisaoCoord,
      parsePlanejamentoText(texto, "foto do planejamento"));
    status.textContent = resumoLeitura(revisao, "Foto lida:");
    mostrarRevisao(revisao);
  }catch(err){
    status.textContent = "Não consegui ler essa foto. Tente outra foto mais nítida/reta, envie PDF/Excel ou lance o previsto manualmente.";
  }finally{
    if(worker) { try{ await worker.terminate(); }catch(err){} }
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
    estado.responsavel = nome; $("inc-responsavel").value = nome; salvar(); render(); mostrarAba("carga");
    toast("Olá, " + nome + "! Nome salvo neste aparelho.");
  };
  $("btn-entrar").addEventListener("click", entrar);
  $("input-nome").addEventListener("keydown", e => { if(e.key === "Enter") entrar(); });
  $("btn-trocar-responsavel").addEventListener("click", () => {
    estado.responsavel = ""; $("inc-responsavel").value = ""; salvar(); render();
    $("input-nome").value = ""; $("input-nome").focus();
  });
  document.querySelectorAll("#nav-abas button").forEach(b =>
    b.addEventListener("click", () => mostrarAba(b.dataset.aba)));
  $("btn-nova-carga").addEventListener("click", () => {
    const numero = estado.cargas.reduce((m,c) => {
      const doRotulo = /^Carga\s+(\d+)$/.exec(c.rotulo||"");
      return Math.max(m, c.numero||0, doRotulo ? Number(doRotulo[1]) : 0);
    }, 0) + 1;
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
    if($("manual-qtd").value.trim() === "" || !(Number($("manual-qtd").value) >= 0)){
      toast("Digite a quantidade prevista (0 apaga o previsto).");
      $("manual-qtd").focus(); return;
    }
    const qtd = Math.min(1000000, Math.floor(Number($("manual-qtd").value)));
    const produtoManual = produtoCanonico(manual.value);
    c.previsto[produtoManual] = qtd;
    c.atualizadoEm = agoraISO(); salvar(); render(); mostrarAba("foto");
    toast("Previsto de " + produtoManual + " definido para " + qtd + " cx nesta carga.");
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
      /* Share recusado pelo aparelho: baixa o Excel em vez de erro cru. */
      try{
        await baixarExcel(c);
        $("relatorio-status").textContent = "O aparelho não deixou compartilhar o arquivo; Excel baixado para anexar manualmente no WhatsApp/e-mail.";
      }catch(err2){
        $("relatorio-status").textContent = "Não foi possível compartilhar nem baixar o Excel. Verifique a internet e tente de novo.";
      }
    }
  });
  $("btn-backup").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(estado,null,2)], {type:"application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "backup-controle-cargas.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
    toast("Backup exportado. Guarde esse arquivo.");
  });
  $("input-restaurar").addEventListener("change", e => {
    const arquivo = e.target.files && e.target.files[0];
    if(!arquivo) return;
    arquivo.text().then(texto => {
      const dados = JSON.parse(texto);
      if(!dados || !Array.isArray(dados.cargas)) throw new Error("arquivo inválido");
      /* Saneia numa cópia primeiro: backup corrompido nunca toca o estado
         atual, nem em memória. */
      const saneado = sanearEstado(dados);
      if(dados.cargas.length && !saneado.cargas.length)
        throw new Error("arquivo inválido");
      if(!confirm("Restaurar o backup com " + saneado.cargas.length +
        " carga(s)? Os dados atuais deste aparelho serão substituídos.")) return;
      estado = saneado;
      $("inc-responsavel").value = estado.responsavel || "";
      salvar(); render(); mostrarAba("relatorio"); toast("Backup restaurado.");
    }).catch(()=>toast("Não consegui restaurar: arquivo de backup inválido. Seus dados atuais não foram alterados."));
    e.target.value = "";
  });
}

/* O script fica no fim do body: inicia já, sem esperar os CDN lentos
   (DOMContentLoaded só dispara depois dos scripts defer do head). */
function iniciarApp(){
  if(estado.responsavel) $("input-nome").value = estado.responsavel;
  ligarEventos();
  render();
  atualizarStatusBancoSql();
  /* Sobe o SQLite em segundo plano; a importação não espera por ele. */
  inicializarBancoSqlProdutos();
}
if(document.readyState === "loading" && !document.getElementById("btn-entrar"))
  document.addEventListener("DOMContentLoaded", iniciarApp);
else iniciarApp();
/* Duas abas no mesmo aparelho: a outra aba salvou, esta recarrega em vez
   de sobrescrever os lançamentos dela no próximo salvar(). */
window.addEventListener("storage", e => {
  if(e.key !== CHAVE || !e.newValue) return;
  try{
    estado = sanearEstado(JSON.parse(e.newValue));
    render();
  }catch(err){}
});

/* Exposto para testes locais automatizados. */
window.__controleCargas = {
  PRODUTOS, PRODUTOS_ORDENADOS, PESOS_VARIAVEIS, PESOS_VARIAVEIS_ORDENADOS,
  GRUPOS_PRODUTOS, grupoProduto, compararProdutos, ordenarProdutos,
  parsePlanejamentoText, parsePlanejamentoPalavras, escolherMelhorLeitura, votarLeiturasFoto, escolherValorVotacao, marcarAbsurdosRevisao, motivosAbsurdoValor, parsePlanejamentoRows, casarProduto, casarPorNome, tokensProduto, parseCsvTexto,
  resumoLeitura, MARCADOR_IMPORTACAO, MARCADOR_BANCO_SQL, PRODUTOS_SQL_SEED,
  consultarProdutoPorCodigo, consultarProdutoPorNome, produtoCanonico, codigoDoProduto, PRODUTOS_ALIAS,
  inicializarBancoSqlProdutos, aguardarBancoSqlProdutos,
  get estadoBancoSql(){ return estadoBancoSql; },
  parsePlanejamentoWorkbook, lerArquivoExcel, lerArquivoPdf, lerArquivoPlanejamento,
  criarCargasDoPlanejamento, gerarRelatorioExcelJS, gerarArquivoExcel, baixarExcel,
  adicionarPeso, removerPeso, dadosExcel, resumoTexto, finalizarCarga, pendencias,
  bloqueio, cargaCompleta, totais, novaCarga, excluirCarga, resumoExclusao,
  get estado(){ return estado; },
  set estado(v){ estado = v; },
  salvar, render, mostrarAba, mostrarRevisao
};
