CREATE DATABASE escola_react_node;

USE escola_react_node;

DROP TABLE alunos;

CREATE TABLE alunos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    idade INT NOT NULL,
    curso VARCHAR(100) NOT NULL,
    dia_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

select * from alunos;