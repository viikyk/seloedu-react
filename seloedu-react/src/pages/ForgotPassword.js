import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import emailService from '../services/emailService';
import authService from '../services/authService';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [tokenInfo, setTokenInfo] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setTokenInfo(null);

    try {
      // Gera token
      const resetToken = authService.generateResetToken();
      
      // "Envia" email
      const result = await emailService.sendPasswordResetEmail(email, resetToken);
      
      if (result.success) {
        setMessage('✅ Token gerado com sucesso! Use o link abaixo:');
        setTokenInfo({
          token: result.resetToken,
          link: result.resetLink
        });
      }
    } catch (error) {
      setMessage('❌ Erro ao gerar token');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Recuperar Senha</h1>
      <p>Digite seu email para receber um link de redefinição:</p>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Email:</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
            required 
            placeholder="seu@email.com"
          />
        </div>
        
        <button 
          type="submit"
          disabled={loading}
          style={{ 
            width: '100%', padding: '12px', 
            background: loading ? '#95a5a6' : '#3498db',
            color: 'white', border: 'none', borderRadius: '5px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? '🔄 Gerando...' : '🔑 Gerar Link de Redefinição'}
        </button>
      </form>

      {message && (
        <div style={{ 
          marginTop: '15px', padding: '12px',
          background: message.includes('✅') ? '#d4edda' : '#f8d7da',
          color: message.includes('✅') ? '#155724' : '#721c24',
          borderRadius: '5px'
        }}>
          {message}
        </div>
      )}

      {tokenInfo && (
        <div style={{ 
          marginTop: '20px', padding: '20px',
          background: '#e8f4fd', border: '2px solid #b3d9ff',
          borderRadius: '8px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#0066cc' }}>📋 Link de Redefinição Gerado!</h3>
          
          <div style={{ marginBottom: '15px' }}>
            <strong>Link:</strong>
            <div style={{ 
              background: '#f8f9fa', 
              padding: '8px', 
              borderRadius: '4px',
              marginTop: '5px',
              fontFamily: 'monospace',
              fontSize: '12px',
              wordBreak: 'break-all'
            }}>
              {tokenInfo.link}
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(tokenInfo.link);
                alert('✅ Link copiado!');
              }}
              style={{ 
                padding: '10px 16px', 
                background: '#28a745', 
                color: 'white', 
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                flex: 1
              }}
            >
              📋 Copiar Link
            </button>
            
            <button 
              onClick={() => window.open(tokenInfo.link, '_blank')}
              style={{ 
                padding: '10px 16px', 
                background: '#007bff', 
                color: 'white', 
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                flex: 1
              }}
            >
              🔗 Abrir Agora
            </button>
          </div>
        </div>
      )}

      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <button 
          onClick={() => navigate('/login')}
          style={{ 
            padding: '8px 16px',
            background: 'transparent', 
            color: '#3498db', 
            border: '1px solid #3498db', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          ← Voltar para Login
        </button>
      </div>
    </div>
  );
};

export default ForgotPassword;