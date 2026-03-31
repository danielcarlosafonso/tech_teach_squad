-- Banco de Dados: Escola
-- Tabelas: alunos, cursos, matriculas

-- Criar tabela de alunos
CREATE TABLE alunos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    data_nascimento DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Criar tabela de cursos
CREATE TABLE cursos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    carga_horaria INT
);

-- Criar tabela de matrículas (relacionamento N:N)
CREATE TABLE matriculas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    aluno_id INT,
    curso_id INT,
    data_matricula DATE DEFAULT CURRENT_DATE,
    FOREIGN KEY (aluno_id) REFERENCES alunos(id),
    FOREIGN KEY (curso_id) REFERENCES cursos(id)
);

-- INSERT: Inserir novos registros
INSERT INTO alunos (nome, email, data_nascimento)
VALUES ('João Silva', 'joao@email.com', '2000-05-15');

INSERT INTO cursos (nome, descricao, carga_horaria)
VALUES ('SQL Fundamentals', 'Aprenda SQL do zero', 40);

-- SELECT: Consultar dados
SELECT nome, email FROM alunos WHERE nome LIKE 'J%';

-- JOIN: Combinar tabelas
SELECT 
    a.nome AS aluno,
    c.nome AS curso,
    m.data_matricula
FROM matriculas m
INNER JOIN alunos a ON m.aluno_id = a.id
INNER JOIN cursos c ON m.curso_id = c.id
ORDER BY m.data_matricula DESC;

-- UPDATE: Atualizar registros
UPDATE alunos 
SET email = 'novoemail@email.com' 
WHERE id = 1;

-- DELETE: Remover registros
DELETE FROM matriculas WHERE aluno_id = 1;

-- Agregações com GROUP BY
SELECT 
    c.nome AS curso,
    COUNT(m.id) AS total_matriculas
FROM cursos c
LEFT JOIN matriculas m ON c.id = m.curso_id
GROUP BY c.id, c.nome
HAVING COUNT(m.id) > 0;