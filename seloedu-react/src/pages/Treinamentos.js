import React from 'react';
import { useNavigate } from 'react-router-dom';

const Treinamentos = () => {
  const navigate = useNavigate();
  
  // Dados mock de treinamentos
  const treinamentos = [
    { id: 1, nome: "React Básico", descricao: "Introdução ao React", duracao: "20h", status: "Ativo" },
    { id: 2, nome: "JavaScript Avançado", descricao: "Conceitos avançados de JS", duracao: "30h", status: "Ativo" },
    { id: 3, nome: "Node.js Fundamentals", descricao: "Backend com Node.js", duracao: "25h", status: "Inativo" },
    { id: 4, nome: "Banco de Dados", descricao: "SQL e NoSQL", duracao: "35h", status: "Ativo" },
    { id: 5, nome: "UI/UX Design", descricao: "Design de interfaces", duracao: "15h", status: "Ativo" }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Lista de Treinamentos</h1>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Duração</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {treinamentos.map(treinamento => (
            <tr key={treinamento.id}>
              <td>{treinamento.id}</td>
              <td>{treinamento.nome}</td>
              <td>{treinamento.descricao}</td>
              <td>{treinamento.duracao}</td>
              <td>{treinamento.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <button 
        style={{ marginTop: '20px', padding: '10px 20px' }}
        onClick={() => navigate('/novo-treinamento')}
      >
        Cadastrar Novo Treinamento
      </button>
    </div>
  );
};

export default Treinamentos;