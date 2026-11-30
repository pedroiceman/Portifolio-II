# Sistema de Acervo da Livraria

Sistema web para controlar o acervo de livros de uma livraria.

**Tecnologias:** HTML5, CSS3, JavaScript (Fetch API), PHP (PDO) e MySQL.

## Funcionalidades

- **Dashboard** (tela inicial): total de títulos, total de exemplares em estoque e valor total do acervo.
- **Cadastrar** novos livros.
- **Alterar** livros já cadastrados.
- **Listar** todos os livros, com paginação (10 por página).
- **Pesquisar** pelo título de forma dinâmica: os resultados aparecem enquanto você digita, sem recarregar a página.

## Estrutura do projeto

```
├── index.html          → Dashboard (tela inicial)
├── livros.html         → Listagem e pesquisa
├── cadastro.html       → Cadastro e alteração
├── css/estilo.css      → Estilo das páginas
├── js/                 → JavaScript do front-end (chamadas à API com fetch)
│   ├── comum.js
│   ├── dashboard.js
│   ├── livros.js
│   └── cadastro.js
├── api/                → Back-end em PHP (regras de negócio e acesso ao banco)
│   ├── conexao.php     → Conexão PDO
│   ├── dashboard.php   → Indicadores do dashboard
│   ├── listar.php      → Lista com paginação e busca
│   ├── buscar.php      → Dados de um livro
│   └── salvar.php      → Cadastra ou altera um livro
└── database/livraria.sql → Criação do banco e dados de exemplo
```

O front-end (HTML, CSS e JS) não acessa o banco diretamente: ele só conversa com os arquivos PHP da pasta `api/`, que respondem em JSON.

## Como executar (XAMPP)

1. Inicie o **Apache** e o **MySQL** no painel do XAMPP.
2. Abra o phpMyAdmin (`http://localhost/phpmyadmin`), vá em **Importar** e selecione o arquivo `database/livraria.sql`.
3. Copie a pasta do projeto para `C:\xampp\htdocs\livraria`.
4. Acesse `http://localhost/livraria`.

Se o seu MySQL tiver outro usuário ou senha, altere em `api/conexao.php`.

## Segurança

- **SQL Injection:** todas as consultas usam *prepared statements* do PDO (`prepare` + `bindValue`/`execute`). Os dados do usuário nunca são colocados diretamente no SQL.
- **XSS:** os textos vindos do banco passam pela função `escaparHtml()` antes de serem exibidos na página.
- **Validação dupla:** os campos são validados no navegador (JavaScript) e novamente no servidor (PHP).
