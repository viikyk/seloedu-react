import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import authService from '../services/authService';

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState('');
  const [tokenValid, setTokenValid] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    // ✅ VALIDAÇÃO IMEDIATA - SEM DEPENDÊNCIAS EXTERNAS
    const tokenFromUrl = searchParams.get('token');
    console.log('🎯 Token da URL:', tokenFromUrl);

    if (tokenFromUrl) {
      setToken(tokenFromUrl);
      
      // ✅ VALIDAÇÃO INSTANTÂNEA - não depende de localStorage
      const validation = authService.validateResetToken(tokenFromUrl);
      console.log('📊 Resultado da validação:', validation);
      
      setTokenValid(validation.isValid);
      
      if (validation.isValid) {
        setMessage('✅ Token válido! Agora defina sua nova senha.');
      } else {
        setMessage(`❌ ${validation.error}`);
      }
    } else {
      setMessage('❌ Token não encontrado na URL');
    }
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!tokenValid) {
      setMessage('❌ Token inválido. Solicite uma nova redefinição.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage('❌ As senhas não coincidem!');
      return;
    }

    const validation = authService.validatePassword(newPassword);
    if (!validation.isValid) {
      setMessage('❌ A senha não atende aos requisitos mínimos de segurança.');
      return;
    }

    // Simulação de sucesso
    authService.markTokenAsUsed(token);
    setMessage('✅ Senha redefinida com sucesso! Redirecionando para login...');
    
    setTimeout(() => {
      navigate('/login');
    }, 3000);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Redefinir Senha</h1>
      
      {/* Status do Token - SEMPRE VISÍVEL */}
      <div style={{ 
        padding: '15px',
        marginBottom: '20px',
        background: tokenValid ? '#d4edda' : '#f8d7da',
        color: tokenValid ? '#155724' : '#721c24',
        border: `1px solid ${tokenValid ? '#c3e6cb' : '#f5c6cb'}`,
        borderRadius: '5px'
      }}>
        {tokenValid ? (
          <div>
            <strong>✅ Token Válido</strong>
            <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
              Pronto para redefinir sua senha
            </p>
          </div>
        ) : (
          <div>
            <strong>❌ Token Inválido</strong>
            <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
              {message.replace('❌ ', '')}
            </p>
          </div>
        )}
      </div>

      {tokenValid ? (
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label>Nova Senha:</label>
            <input 
              type="password" 
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '10px', 
                marginTop: '5px',
                border: '1px solid #ddd',
                borderRadius: '5px'
              }}
              required 
              placeholder="Digite a nova senha"
            />
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label>Confirmar Nova Senha:</label>
            <input 
              type="password" 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '10px', 
                marginTop: '5px',
                border: '1px solid #ddd',
                borderRadius: '5px'
              }}
              required 
              placeholder="Confirme a nova senha"
            />
          </div>
          
          <button 
            type="submit"
            style={{ 
              width: '100%', 
              padding: '12px', 
              background: '#27ae60', 
              color: 'white', 
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            🔑 Redefinir Senha
          </button>
        </form>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={() => navigate('/forgot-password')}
            style={{ 
              padding: '12px 24px', 
              background: '#3498db', 
              color: 'white', 
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px',
              marginBottom: '10px'
            }}
          >
            📧 Solicitar Novo Token
          </button>
          
          <p style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>
            💡 <strong>Dica:</strong> Certifique-se de que o link foi copiado corretamente
          </p>
        </div>
      )}

      {message && (
        <div style={{ 
          marginTop: '15px', 
          padding: '12px',
          background: message.includes('✅') ? '#d4edda' : '#f8d7da',
          color: message.includes('✅') ? '#155724' : '#721c24',
          borderRadius: '5px',
          border: `1px solid ${message.includes('✅') ? '#c3e6cb' : '#f5c6cb'}`
        }}>
          {message}
        </div>
      )}

      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <button 
          onClick={() => navigate('/login')}
          style={{ 
            padding: '8px 16px', 
            background: 'transparent', 
            color: '#666', 
            border: '1px solid #666',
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

export default ResetPassword;