import React from 'react';

const Users = () => {
  // Dados dos usuários - EXATAMENTE como pediu o professor
  const users = [
    { id: 1, nome: "João Silva", email: "joao@seloedu.com", perfil: "Aluno", status: "Ativo" },
    { id: 2, nome: "Maria Santos", email: "maria@seloedu.com", perfil: "Instrutor", status: "Ativo" },
    { id: 3, nome: "Pedro Oliveira", email: "pedro@seloedu.com", perfil: "Coordenador", status: "Ativo" },
    { id: 4, nome: "Ana Costa", email: "ana@seloedu.com", perfil: "Aluno", status: "Inativo" },
    { id: 5, nome: "Carlos Lima", email: "carlos@seloedu.com", perfil: "Instrutor", status: "Ativo" },
    { id: 6, nome: "Juliana Pereira", email: "juliana@seloedu.com", perfil: "Aluno", status: "Ativo" },
    { id: 7, nome: "Roberto Alves", email: "roberto@seloedu.com", perfil: "Coordenador", status: "Inativo" }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Lista de Usuários</h1>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Perfil</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.nome}</td>
              <td>{user.email}</td>
              <td>{user.perfil}</td>
              <td>{user.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;