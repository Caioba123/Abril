const express = require("express");
const cors = require("cors");
const conexao = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API funcionando com MySQL!");
});


app.post("/alunos", (req, res) => {
  const { nome, email, idade, curso } = req.body;
  console.log(req.body);

  if (!nome || !email || idade === undefined || !curso) {
    return res.status(400).json({
      erro: "Todos os campos são obrigatórios"
    });
  }

  const sql = `
    INSERT INTO alunos (nome, email, idade, curso)
    VALUES (?, ?, ?, ?)
  `;

  conexao.query(sql, [nome, email, Number(idade), curso], (erro, resultado) => {
    if (erro) {
      console.error("Erro ao salvar aluno:", erro);
      return res.status(500).json({
        erro: "Erro ao salvar no banco de dados"
      });
    }

    res.status(201).json({
      mensagem: "Aluno cadastrado com sucesso!",
      id: resultado.insertId
    });
  });
});

app.get("/alunos", (req, res) => {
  conexao.query("SELECT * FROM alunos", (erro, resultados) => {
    if (erro) {
      return res.status(500).json({ erro: "Erro ao buscar alunos" });
    }
    res.json(resultados);
  });
});

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});