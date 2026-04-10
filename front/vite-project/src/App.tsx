import { useState } from "react";

type Aluno = {
  id: number;
  nome: string;
  email: string;
  idade: number;
  curso: string;
};

function App() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState("");
  const [curso, setCurso] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [alunos, setAlunos] = useState<Aluno[]>([]);

  // 🔥 CADASTRAR
  const cadastrarAluno = async () => {
    if (!nome || !email || !idade || !curso) {
      setMensagem("Preencha todos os campos!");
      return;
    }

    try {
      const resposta = await fetch("http://localhost:3001/alunos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          email,
          idade: Number(idade),
          curso,
        }),
      });

      const data = await resposta.json();

      if (!resposta.ok) {
        setMensagem(data.erro || "Erro ao cadastrar aluno.");
        return;
      }

      setMensagem(data.mensagem);

      // limpar campos
      setNome("");
      setEmail("");
      setIdade("");
      setCurso("");

    } catch (erro) {
      console.error("Erro ao cadastrar aluno:", erro);
      setMensagem("Erro de conexão com o servidor.");
    }
  };

  // 🔥 VISUALIZAR
  const buscarAlunos = async () => {
    try {
      const resposta = await fetch("http://localhost:3001/alunos");

      if (!resposta.ok) {
        setMensagem("Erro ao buscar alunos.");
        return;
      }

      const data = await resposta.json();
      setAlunos(data);
      setMensagem("");

    } catch (erro) {
      console.error("Erro ao buscar alunos:", erro);
      setMensagem("Erro de conexão com o servidor.");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Cadastro de Aluno</h1>

      <input
        type="text"
        placeholder="Digite o nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <br /><br />

      <input
        type="email"
        placeholder="Digite o email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Digite a idade"
        value={idade}
        onChange={(e) => setIdade(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Digite o curso"
        value={curso}
        onChange={(e) => setCurso(e.target.value)}
      />
      <br /><br />

      {/* BOTÕES */}
      <button onClick={cadastrarAluno}>Cadastrar</button>

      <button
        onClick={buscarAlunos}
        style={{ marginLeft: "10px" }}
      >
        Visualizar
      </button>

      <p>{mensagem}</p>

      {/* LISTA */}
      <h2>Lista de Alunos</h2>

      {alunos.length === 0 ? (
        <p>Nenhum aluno carregado.</p>
      ) : (
        alunos.map((aluno) => (
          <div
            key={aluno.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              margin: "10px 0",
              borderRadius: "5px",
            }}
          >
            <p><strong>Nome:</strong> {aluno.nome}</p>
            <p><strong>Email:</strong> {aluno.email}</p>
            <p><strong>Idade:</strong> {aluno.idade}</p>
            <p><strong>Curso:</strong> {aluno.curso}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;