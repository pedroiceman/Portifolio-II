<?php
// Cadastra um novo livro ou altera um livro existente.
// Recebe os dados do formulário via POST.
// Se vier um "id", faz UPDATE; se não vier, faz INSERT.

require 'conexao.php';

// Só aceita requisições do tipo POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responder(['erro' => 'Método não permitido.'], 405);
}

// Lê os campos enviados pelo formulário
$id         = isset($_POST['id']) ? (int) $_POST['id'] : 0;
$titulo     = trim($_POST['titulo'] ?? '');
$autor      = trim($_POST['autor'] ?? '');
$editora    = trim($_POST['editora'] ?? '');
$isbn       = trim($_POST['isbn'] ?? '');
$ano        = trim($_POST['ano_publicacao'] ?? '');
$genero     = trim($_POST['genero'] ?? '');
$preco      = trim($_POST['preco'] ?? '');
$quantidade = trim($_POST['quantidade'] ?? '');

// Validação no servidor (nunca confiar só na validação do navegador)
$erros = [];

// Título: obrigatório, até 200 caracteres
if ($titulo === '') {
    $erros['titulo'] = 'Informe o título.';
} elseif (mb_strlen($titulo) > 200) {
    $erros['titulo'] = 'O título pode ter no máximo 200 caracteres.';
}

// Autor: obrigatório, até 150 caracteres
if ($autor === '') {
    $erros['autor'] = 'Informe o autor.';
} elseif (mb_strlen($autor) > 150) {
    $erros['autor'] = 'O autor pode ter no máximo 150 caracteres.';
}

// Ano: opcional, mas se vier precisa ser um ano válido
if ($ano !== '' &&(!is_numeric($ano) || $ano < 1000 || $ano > date('Y'))) {
    $erros['ano_publicacao'] = 'Informe um ano válido.';
}

// Preço: obrigatório, número maior ou igual a zero
if ($preco === '' ||!is_numeric($preco) || $preco < 0) {
    $erros['preco'] = 'Informe um preço válido (maior ou igual a zero).';
}

// Quantidade: obrigatória, número inteiro sem sinal
if ($quantidade === '' ||!ctype_digit($quantidade)) {
    $erros['quantidade'] = 'Informe uma quantidade válida (número inteiro).';
}

// Se houver algum erro, devolve a lista de erros e não salva nada
if (count($erros) > 0) {
    responder(['erro' => 'Verifique os campos do formulário.', 'campos' => $erros], 422);
}

// Campos opcionais vazios são gravados como NULL
$dados = [
    ':titulo'     => $titulo,
    ':autor'      => $autor,
    ':editora'    => $editora === '' ? null : $editora,
    ':isbn'       => $isbn === '' ? null : $isbn,
    ':ano'        => $ano === '' ? null : (int) $ano,
    ':genero'     => $genero === '' ? null : $genero,
    ':preco'      => $preco,
    ':quantidade' => (int) $quantidade,
];

if ($id > 0) {
    // ALTERAR
    $sql = $pdo->prepare(
        'UPDATE livros SET titulo = :titulo, autor = :autor, editora = :editora, isbn = :isbn,
         ano_publicacao = :ano, genero = :genero, preco = :preco, quantidade = :quantidade
         WHERE id = :id'
    );
    $dados[':id'] = $id;
    $sql->execute($dados);

    responder(['mensagem' => 'Livro alterado com sucesso!']);
} else {
    // CADASTRAR
    $sql = $pdo->prepare(
        'INSERT INTO livros (titulo, autor, editora, isbn, ano_publicacao, genero, preco, quantidade)
         VALUES (:titulo, :autor, :editora, :isbn, :ano, :genero, :preco, :quantidade)'
    );
    $sql->execute($dados);

    responder(['mensagem' => 'Livro cadastrado com sucesso!', 'id' => $pdo->lastInsertId()], 201);
}
