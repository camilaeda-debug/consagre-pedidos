/**
 * Consagre · recebe os pedidos da página e grava na planilha.
 * Cole este código em Extensões → Apps Script da planilha de pedidos (veja LEIA-ME.md).
 * Cada peça vira uma linha: dá para filtrar por estampa, cor e tamanho para a produção.
 */
const ABA = 'Pedidos';
const COLUNAS = ['Data', 'Pedido', 'Nome', 'WhatsApp', 'Entrega', 'Observações',
  'Estampa', 'Cor', 'Tamanho', 'Qtd', 'Preço un.', 'SKU', 'Total do pedido', 'Status'];

function aba_() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  let aba = planilha.getSheetByName(ABA);
  if (!aba) {
    aba = planilha.insertSheet(ABA);
    aba.appendRow(COLUNAS);
    aba.setFrozenRows(1);
    aba.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold');
  }
  return aba;
}

// Texto que começa com = + - @ viraria fórmula; o apóstrofo mantém como texto.
function texto_(v, max) {
  let s = String(v == null ? '' : v).slice(0, max || 300);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function doPost(e) {
  const trava = LockService.getScriptLock();
  trava.waitLock(10000);
  try {
    const p = JSON.parse(e.parameter.pedido);
    const itens = (p.itens || []).slice(0, 50);
    if (!itens.length) throw new Error('pedido sem itens');
    const agora = new Date();
    const linhas = itens.map(function (x) {
      return [agora, texto_(p.id, 30), texto_(p.nome, 80), texto_(p.telefone, 20), texto_(p.entrega, 40),
        texto_(p.obs, 300), texto_(x.estampa, 60), texto_(x.cor, 20), texto_(x.tam, 4),
        Math.min(Number(x.qtd) || 1, 20), Number(p.preco) || 0, texto_(x.sku, 20), Number(p.total) || 0, 'Novo'];
    });
    const aba = aba_();
    aba.getRange(aba.getLastRow() + 1, 1, linhas.length, COLUNAS.length).setValues(linhas);
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('erro: ' + err.message);
  } finally {
    trava.releaseLock();
  }
}

// Rode uma vez pelo editor (botão Executar) para criar a aba e autorizar o acesso.
function preparar() {
  aba_();
}
