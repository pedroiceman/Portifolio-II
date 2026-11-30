<?php
// Conexão com o banco de dados usando PDO.
// Ajuste os dados abaixo conforme o seu MySQL (padrão do XAMPP: usuário root sem senha).

// Dados de acesso ao banco
$host   = 'localhost';
$banco   = 'livraria';
$usuario = 'root';
$senha   = '';

// Todas as respostas da API são em JSON
header('Content-Type: application/json; charset=utf-8');

// Tenta conectar; se falhar, devolve um erro em JSON e para o script
try {
    $pdo = new PDO("mysql:host=$host;dbname=$banco;charset=utf8mb4", $usuario, $senha);
    // Lança exceção quando acontecer algum erro de SQL
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    // Retorna os resultados como array associativo
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['erro' => 'Não foi possível conectar ao banco de dados.']);
    exit;
}

// Função auxiliar para enviar uma resposta JSON e encerrar o script
function responder($dados, $status = 200)
{
    http_response_code($status);
    echo json_encode($dados);
    exit;
}
