// Listagem de livros com paginação e busca dinâmica (sem recarregar a página)

// Variáveis que guardam a página atual, o total de páginas e o temporizador da busca
let paginaAtual = 1;
let totalPaginas = 1;
let tempoBusca = null;

// Busca os livros no PHP (página atual + texto digitado)
function carregarLivros() {
  // Monta a URL com a página e o texto da busca
  const busca = document.getElementById('busca').value;
  const url = 'api/listar.php?pagina=' + paginaAtual + '&busca=' + encodeURIComponent(busca);

  fetch(url)
    .then(function (resposta) {
      return resposta.json();
    })
    .then(function (dados) {
      // Guarda a paginação e desenha a tabela
      paginaAtual = dados.pagina;
      totalPaginas = dados.totalPaginas;
      mostrarLivros(dados.livros);

      // Atualiza o total, o texto da página e liga/desliga os botões
      document.getElementById('info-total').textContent = dados.total + ' livro(s) encontrado(s).';
      document.getElementById('pagina-atual').textContent = 'Página ' + paginaAtual + ' de ' + totalPaginas;
      document.getElementById('anterior').disabled = paginaAtual <= 1;
      document.getElementById('proxima').disabled = paginaAtual >= totalPaginas;
    })
    .catch(function () {
      alert('Erro ao carregar os livros.');
    });
}

// Monta as linhas da tabela com os livros recebidos
function mostrarLivros(livros) {
  const tabela = document.getElementById('tabela-livros');

  // Nenhum resultado: mostra uma mensagem
  if (livros.length === 0) {
    tabela.innerHTML = '<tr><td colspan="6">Nenhum livro encontrado.</td></tr>';
    return;
  }

  // Cria uma linha <tr> para cada livro
  let html = '';
  for (let i = 0; i < livros.length; i++) {
    const livro = livros[i];
    html += '<tr>';
    html += '<td>' + escaparHtml(livro.titulo) + '</td>';
    html += '<td>' + escaparHtml(livro.autor) + '</td>';
    html += '<td class="esconder-celular">' + escaparHtml(livro.genero) + '</td>';
    html += '<td>' + formatarMoeda(livro.preco) + '</td>';
    html += '<td class="esconder-celular">' + livro.quantidade + '</td>';
    html += '<td><a class="botao" href="cadastro.html?id=' + livro.id + '">Editar</a></td>';
    html += '</tr>';
  }
  tabela.innerHTML = html;
}

// Busca enquanto o usuário digita.
// Espera 300ms depois da última tecla para não fazer uma requisição a cada letra.
document.getElementById('busca').addEventListener('input', function () {
  clearTimeout(tempoBusca);
  tempoBusca = setTimeout(function () {
    paginaAtual = 1;
    carregarLivros();
  }, 300);
});

// Botão "Anterior": volta uma página
document.getElementById('anterior').addEventListener('click', function () {
  if (paginaAtual > 1) {
    paginaAtual--;
    carregarLivros();
  }
});

// Botão "Próxima": avança uma página
document.getElementById('proxima').addEventListener('click', function () {
  if (paginaAtual < totalPaginas) {
    paginaAtual++;
    carregarLivros();
  }
});

// Carrega a primeira página assim que a página abre
carregarLivros();
