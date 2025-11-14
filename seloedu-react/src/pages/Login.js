import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: '15px' }}>
          <label>E-mail:</label>
          <input 
            type="email" 
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
            required 
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Senha:</label>
          <input 
            type="password" 
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
            required 
          />
        </div>
        <button 
          type="submit"
          style={{ padding: '10px 20px', fontSize: '16px', width: '100%' }}
        >
          Entrar
        </button>
      </form>

      <p style={{ marginTop: '15px', textAlign: 'center' }}>
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); navigate('/forgot-password'); }}
          style={{ color: 'blue' }}
        >
          Esqueci minha senha
        </a>
      </p>
    </div>
  );
};

export default Login;