import { useState } from "react";
import axios from "axios";

function App() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [idade, setIdade] = useState("");
  const [curso, setCurso] = useState("");

  const cadastrarAluno = async () => {
    try {
      const resposta = await axios.post("http://localhost:3001/alunos", {
        nome,
        email,
        idade: Number(idade),
        curso,
      });

      setMensagem(resposta.data.mensagem);
      setNome("");
      setEmail("");
      setIdade("");
      setCurso("");
    } catch (erro) {
      console.error("Erro ao cadastrar aluno:", erro);
      setMensagem("Erro ao cadastrar aluno.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Cadastro de Aluno</h1>

      <input
        type="text"
        placeholder="Digite o nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <br />
      

      <input
        type="text"
        placeholder="Digite o email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      

      <input
       type="number"
       placeholder="Digite a idade"
       value={idade}
       onChange={(e) => setIdade(e.target.value)}
      />
      <br />
      

      <input
       type="text"
       placeholder="Digite o curso"
       value={curso}
       onChange={(e) => setCurso(e.target.value)}
      />
      <br />
      
      <br />
      <button onClick={cadastrarAluno}>Cadastrar</button>

      <p>{mensagem}</p>
    </div>
  );
}

export default App;