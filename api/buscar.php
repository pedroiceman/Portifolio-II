<?php
// Retorna os dados de um único livro pelo id.
// Exemplo: api/buscar.php?id=3

require 'conexao.php';

// Lê o id enviado na URL
$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;

// Procura o livro no banco
$sql = $pdo->prepare('SELECT * FROM livros WHERE id = :id');
$sql->bindValue(':id', $id, PDO::PARAM_INT);
$sql->execute();
$livro = $sql->fetch();

// Se não encontrou, avisa com erro 404
if (!$livro) {
    responder(['erro' => 'Livro não encontrado.'], 404);
}

// Envia os dados do livro
responder($livro);
