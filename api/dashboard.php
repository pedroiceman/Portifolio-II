<?php
// Retorna os indicadores exibidos no dashboard da tela inicial.

require 'conexao.php';

// Calcula os totais: quantidade de títulos, de exemplares e valor do estoque
$sql = $pdo->query(
    'SELECT
        COUNT(*)               AS total_titulos,
        SUM(quantidade)         AS total_exemplares,
        SUM(preco * quantidade) AS valor_total
     FROM livros'
);
$indicadores = $sql->fetch();

// Últimos 5 livros cadastrados
$sql = $pdo->query('SELECT titulo, autor FROM livros ORDER BY id DESC LIMIT 5');
$ultimos = $sql->fetchAll();

// Envia os indicadores para o front-end (convertendo para número)
responder([
    'total_titulos'   => (int) $indicadores['total_titulos'],
    'total_exemplares' => (int) $indicadores['total_exemplares'],
    'valor_total'      => (float) $indicadores['valor_total'],
    'ultimos'          => $ultimos,
]);
