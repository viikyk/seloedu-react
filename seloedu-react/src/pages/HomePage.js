import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Bem-vindo ao SELOEDU – Seu gerenciador de aplicação de treinamentos.</h1>
      <p>Faça login para acessar o painel.</p>
      <button 
        onClick={() => navigate('/login')}
        style={{ padding: '10px 20px', fontSize: '16px' }}
      >
        Entrar
      </button>
    </div>
  );
};

export default HomePage;
