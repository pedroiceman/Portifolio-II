// Formulário de cadastro e alteração de livros

// Referência ao formulário e lista com os nomes dos campos
const formulario = document.getElementById('formulario');
const campos = ['titulo', 'autor', 'editora', 'isbn', 'ano_publicacao', 'genero', 'preco', 'quantidade'];

// Se a URL tiver ?id=5, estamos editando o livro 5
const parametros = new URLSearchParams(window.location.search);
const idLivro = parametros.get('id');

if (idLivro) {
  document.getElementById('titulo-pagina').textContent = 'Alterar livro';
  carregarLivro(idLivro);
}

// Busca os dados do livro e preenche o formulário
function carregarLivro(id) {
  fetch('api/buscar.php?id=' + encodeURIComponent(id))
    .then(function (resposta) {
      return resposta.json();
    })
    .then(function (livro) {
      // Livro não encontrado: mostra o erro
      if (livro.erro) {
        mostrarMensagem(livro.erro, 'falha');
        return;
      }
      // Coloca o id no campo escondido e preenche cada campo do formulário
      document.getElementById('id').value = livro.id;
      for (let i = 0; i < campos.length; i++) {
        const campo = campos[i];
        document.getElementById(campo).value = livro[campo] === null ? '' : livro[campo];
      }
    });
}

// Mostra uma mensagem no topo do formulário (tipo: 'sucesso' ou 'falha')
function mostrarMensagem(texto, tipo) {
  document.getElementById('mensagem').innerHTML =
    '<div class="mensagem ' + tipo + '">' + escaparHtml(texto) + '</div>';
}

// Apaga as mensagens de erro de todos os campos
function limparErros() {
  const erros = document.querySelectorAll('.erro');
  for (let i = 0; i < erros.length; i++) {
    erros[i].textContent = '';
  }
}

// Mostra a mensagem de erro embaixo de um campo
function mostrarErro(campo, texto) {
  const elemento = document.getElementById('erro-' + campo);
  if (elemento) {
    elemento.textContent = texto;
  }
}

// Validação feita no navegador, antes de enviar
function validarFormulario() {
  let valido = true;

  // Título e autor são obrigatórios
  if (document.getElementById('titulo').value.trim() === '') {
    mostrarErro('titulo', 'Informe o título.');
    valido = false;
  }
  if (document.getElementById('autor').value.trim() === '') {
    mostrarErro('autor', 'Informe o autor.');
    valido = false;
  }

  // Preço não pode ficar vazio nem ser negativo
  const preco = document.getElementById('preco').value;
  if (preco === '' || Number(preco) < 0) {
    mostrarErro('preco', 'Informe um preço válido.');
    valido = false;
  }

  // Quantidade precisa ser um número inteiro, zero ou maior
  const quantidade = document.getElementById('quantidade').value;
  if (quantidade === '' || Number(quantidade) < 0 || !Number.isInteger(Number(quantidade))) {
    mostrarErro('quantidade', 'Informe uma quantidade válida (número inteiro).');
    valido = false;
  }

  return valido;
}

// Executado quando o usuário clica em "Salvar"
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault(); // não recarrega a página

  // Limpa mensagens anteriores
  limparErros();
  document.getElementById('mensagem').innerHTML = '';

  // Para aqui se algum campo estiver inválido
  if (!validarFormulario()) {
    return;
  }

  // Desliga o botão para evitar clique duplo enquanto salva
  const botao = document.getElementById('botao-salvar');
  botao.disabled = true;

  // Envia os dados para o PHP sem recarregar a página
  fetch('api/salvar.php', {
    method: 'POST',
    body: new FormData(formulario)
  })
    .then(function (resposta) {
      return resposta.json();
    })
    .then(function (dados) {
      botao.disabled = false;

      // O servidor recusou: mostra a mensagem geral e os erros de cada campo
      if (dados.erro) {
        mostrarMensagem(dados.erro, 'falha');
        // Mostra os erros de cada campo que o servidor encontrou
        if (dados.campos) {
          for (const campo in dados.campos) {
            mostrarErro(campo, dados.campos[campo]);
          }
        }
        return;
      }

      // Deu certo: mostra a mensagem de sucesso
      mostrarMensagem(dados.mensagem, 'sucesso');

      // Depois de cadastrar um livro novo, limpa o formulário
      if (!idLivro) {
        formulario.reset();
      }
    })
    .catch(function () {
      // Falha de rede ou servidor fora do ar
      botao.disabled = false;
      mostrarMensagem('Erro ao comunicar com o servidor.', 'falha');
    });
});
