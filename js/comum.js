// Funções usadas em várias páginas

// Formata um número como dinheiro: 1234.5 -> "R$ 1.234,50"
function formatarMoeda(valor) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Evita que textos vindos do banco sejam interpretados como HTML (proteção contra XSS)
function escaparHtml(texto) {
  if (texto === null || texto === undefined) {
    return '';
  }
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
