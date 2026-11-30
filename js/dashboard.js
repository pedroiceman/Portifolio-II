// Carrega os indicadores do dashboard

function carregarDashboard() {
  // Pede os indicadores ao PHP
  fetch('api/dashboard.php')
    .then(function (resposta) {
      // Converte a resposta de texto JSON para objeto
      return resposta.json();
    })
    .then(function (dados) {
      // Preenche os três cards
      document.getElementById('total-titulos').textContent = dados.total_titulos;
      document.getElementById('total-exemplares').textContent = dados.total_exemplares;
      document.getElementById('valor-total').textContent = formatarMoeda(dados.valor_total);

      // Monta a lista dos últimos livros cadastrados
      let html = '';
      for (let i = 0; i < dados.ultimos.length; i++) {
        const livro = dados.ultimos[i];
        html += '<li>' + escaparHtml(livro.titulo) + ' - ' + escaparHtml(livro.autor) + '</li>';
      }
      document.getElementById('ultimos').innerHTML = html;
    })
    .catch(function () {
      // Executado se a requisição falhar
      alert('Erro ao carregar o dashboard. Verifique se o banco de dados está ligado.');
    });
}

// Carrega os dados assim que a página abre
carregarDashboard();
