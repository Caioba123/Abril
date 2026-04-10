const mysql = require("mysql2");

const conexao = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "escola_react_node"
});

conexao.connect((erro) => {
  if (erro) {
    console.error("Erro ao conectar:", erro);
  } else {
    console.log("Conectado ao MySQL");
  }
});

module.exports = conexao;