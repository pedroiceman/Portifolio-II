<?php
// Lista os livros com paginação e busca opcional pelo título.
// Exemplo: api/listar.php?pagina=2&busca=dom

require 'conexao.php';

// Quantidade de livros mostrados por página
$porPagina = 10;

// Lê a página pedida (mínimo 1)
$pagina = isset($_GET['pagina']) ? (int) $_GET['pagina'] : 1;
if ($pagina < 1) {
    $pagina = 1;
}

// Lê o texto da busca e monta o padrão do LIKE (ex.: "%dom%")
$busca = isset($_GET['busca']) ? trim($_GET['busca']) : '';
$termo = '%' . $busca . '%';

// 1) Conta quantos livros existem (considerando a busca)
$sql = $pdo->prepare('SELECT COUNT(*) FROM livros WHERE titulo LIKE :termo');
$sql->bindValue(':termo', $termo);
$sql->execute();
$total = (int) $sql->fetchColumn();

// Calcula o total de páginas e corrige a página se ela passar do limite
$totalPaginas = (int) ceil($total / $porPagina);
if ($totalPaginas < 1) {
    $totalPaginas = 1;
}
if ($pagina > $totalPaginas) {
    $pagina = $totalPaginas;
}

// Posição do primeiro livro da página (ex.: página 2 começa no 10)
$inicio = ($pagina - 1) * $porPagina;

// 2) Busca os livros da página atual
$sql = $pdo->prepare(
    'SELECT * FROM livros
     WHERE titulo LIKE :termo
     ORDER BY titulo
     LIMIT :limite OFFSET :inicio'
);
$sql->bindValue(':termo', $termo);
$sql->bindValue(':limite', $porPagina, PDO::PARAM_INT);
$sql->bindValue(':inicio', $inicio, PDO::PARAM_INT);
$sql->execute();
$livros = $sql->fetchAll();

// 3) Envia os livros e os dados da paginação para o front-end
responder([
    'livros'     => $livros,
    'pagina'       => $pagina,
    'totalPaginas' => $totalPaginas,
    'total'        => $total,
]);
