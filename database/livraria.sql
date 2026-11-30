-- Banco de dados do Sistema de Acervo da Livraria
-- Compatível com MySQL / MariaDB (XAMPP)

-- Garante que os acentos sejam importados corretamente
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS livraria
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE livraria;

DROP TABLE IF EXISTS livros;

CREATE TABLE livros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  autor VARCHAR(150) NOT NULL,
  editora VARCHAR(120),
  isbn VARCHAR(20),
  ano_publicacao INT,
  genero VARCHAR(60),
  preco DECIMAL(10,2) NOT NULL DEFAULT 0,
  quantidade INT NOT NULL DEFAULT 0,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Dados de exemplo
INSERT INTO livros (titulo, autor, editora, isbn, ano_publicacao, genero, preco, quantidade) VALUES
('Dom Casmurro', 'Machado de Assis', 'Penguin', '9788582850350', 1899, 'Romance', 29.90, 12),
('Memórias Póstumas de Brás Cubas', 'Machado de Assis', 'Penguin', '9788582850473', 1881, 'Romance', 34.90, 8),
('O Cortiço', 'Aluísio Azevedo', 'Ática', '9788508133000', 1890, 'Romance', 24.50, 5),
('Vidas Secas', 'Graciliano Ramos', 'Record', '9788501114877', 1938, 'Romance', 39.90, 10),
('Grande Sertão: Veredas', 'João Guimarães Rosa', 'Companhia das Letras', '9788535932195', 1956, 'Romance', 89.90, 3),
('A Hora da Estrela', 'Clarice Lispector', 'Rocco', '9788532508126', 1977, 'Romance', 32.00, 7),
('Capitães da Areia', 'Jorge Amado', 'Companhia das Letras', '9788535914061', 1937, 'Romance', 44.90, 6),
('O Alienista', 'Machado de Assis', 'Ática', '9788508165254', 1882, 'Conto', 19.90, 15),
('Sagarana', 'João Guimarães Rosa', 'Global', '9788526020856', 1946, 'Conto', 54.90, 2),
('Quarto de Despejo', 'Carolina Maria de Jesus', 'Ática', '9788508171279', 1960, 'Biografia', 36.90, 9),
('1984', 'George Orwell', 'Companhia das Letras', '9788535914849', 1949, 'Ficção Científica', 49.90, 14),
('Admirável Mundo Novo', 'Aldous Huxley', 'Biblioteca Azul', '9788525056009', 1932, 'Ficção Científica', 52.90, 4),
('Fahrenheit 451', 'Ray Bradbury', 'Biblioteca Azul', '9788525052247', 1953, 'Ficção Científica', 46.90, 0),
('O Senhor dos Anéis: A Sociedade do Anel', 'J. R. R. Tolkien', 'HarperCollins', '9788595084759', 1954, 'Fantasia', 69.90, 6),
('O Hobbit', 'J. R. R. Tolkien', 'HarperCollins', '9788595084742', 1937, 'Fantasia', 49.90, 11),
('O Pequeno Príncipe', 'Antoine de Saint-Exupéry', 'Agir', '9788522008731', 1943, 'Infantil', 24.90, 20),
('Orgulho e Preconceito', 'Jane Austen', 'Martin Claret', '9788572329798', 1813, 'Romance', 29.90, 1),
('Cem Anos de Solidão', 'Gabriel García Márquez', 'Record', '9788501012074', 1967, 'Romance', 64.90, 5),
('Sapiens: Uma Breve História da Humanidade', 'Yuval Noah Harari', 'L&PM', '9788525432186', 2011, 'História', 59.90, 8),
('O Código Limpo', 'Robert C. Martin', 'Alta Books', '9788576082675', 2008, 'Tecnologia', 99.90, 4),
('Entendendo Algoritmos', 'Aditya Y. Bhargava', 'Novatec', '9788575225639', 2016, 'Tecnologia', 74.90, 7),
('Assassinato no Expresso do Oriente', 'Agatha Christie', 'HarperCollins', '9788595086777', 1934, 'Policial', 39.90, 2),
('O Diário de Anne Frank', 'Anne Frank', 'Record', '9788501044457', 1947, 'Biografia', 42.90, 6),
('A Revolução dos Bichos', 'George Orwell', 'Companhia das Letras', '9788535909555', 1945, 'Ficção Científica', 34.90, 13);
