import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NovoTreinamento = () => {
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    duracao: '',
    status: 'Ativo'
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulação de cadastro - aqui iria para a API
    alert('Treinamento cadastrado com sucesso!');
    navigate('/treinamentos');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Cadastrar Novo Treinamento</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Nome do Treinamento:</label><br />
          <input 
            type="text" 
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            required 
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>Descrição:</label><br />
          <textarea 
            name="descricao"
            value={formData.descricao}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px', height: '80px' }}
            required 
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>Duração:</label><br />
          <input 
            type="text" 
            name="duracao"
            value={formData.duracao}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            placeholder="Ex: 20h, 30h"
            required 
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>Status:</label><br />
          <select 
            name="status"
            value={formData.status}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          >
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>
        </div>
        
        <button 
          type="submit"
          style={{ padding: '10px 20px', fontSize: '16px', marginRight: '10px' }}
        >
          Cadastrar
        </button>
        
        <button 
          type="button"
          onClick={() => navigate('/treinamentos')}
          style={{ padding: '10px 20px', fontSize: '16px' }}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default NovoTreinamento;