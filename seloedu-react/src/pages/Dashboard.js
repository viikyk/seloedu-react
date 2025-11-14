import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Buscar dados do GitHub
  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        // Buscar dados do usuário
        const userResponse = await fetch('https://api.github.com/users/viikyk');
        const userData = await userResponse.json();
        setUserData(userData);

        // Buscar repositórios
        const reposResponse = await fetch('https://api.github.com/users/viikyk/repos?sort=updated');
        const reposData = await reposResponse.json();
        setRepos(reposData.slice(0, 6)); // Pegar apenas 6 repositórios mais recentes
      } catch (error) {
        console.error('Erro ao buscar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Carregando seu perfil...</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      {/* Cabeçalho */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#2c3e50', margin: 0 }}>Dashboard SELOEDU</h1>
        <button 
          onClick={() => navigate('/')} 
          style={{ 
            padding: '8px 16px', 
            background: '#e74c3c', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Sair
        </button>
      </div>

      {/* Perfil estilo GitHub */}
      <div style={{ display: 'flex', gap: '30px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {/* Card do Perfil */}
        <div style={{ 
          border: '1px solid #ddd', 
          borderRadius: '10px', 
          padding: '25px', 
          width: '300px',
          textAlign: 'center',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          background: 'white'
        }}>
          <img 
            src={userData.avatar_url} 
            alt="Avatar" 
            style={{ 
              width: '120px', 
              height: '120px', 
              borderRadius: '50%', 
              marginBottom: '15px',
              border: '3px solid #3498db'
            }}
          />
          <h2 style={{ margin: '10px 0', color: '#2c3e50' }}>{userData.name || userData.login}</h2>
          <p style={{ color: '#666', margin: '5px 0' }}>@{userData.login}</p>
          <p style={{ color: '#7f8c8d', margin: '10px 0', fontSize: '14px' }}>{userData.bio}</p>
          
          <div style={{ margin: '15px 0' }}>
            <span style={{ 
              background: '#3498db', 
              color: 'white', 
              padding: '5px 15px', 
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>
              {userData.type || 'Usuário'}
            </span>
          </div>

          {/* Estatísticas */}
          <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#2c3e50' }}>
                {userData.public_repos}
              </div>
              <div style={{ fontSize: '12px', color: '#7f8c8d' }}>Repositórios</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#2c3e50' }}>
                {userData.followers}
              </div>
              <div style={{ fontSize: '12px', color: '#7f8c8d' }}>Seguidores</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#2c3e50' }}>
                {userData.following}
              </div>
              <div style={{ fontSize: '12px', color: '#7f8c8d' }}>Seguindo</div>
            </div>
          </div>

          <p style={{ marginTop: '15px', color: '#95a5a6', fontSize: '12px' }}>
            No GitHub desde {new Date(userData.created_at).getFullYear()}
          </p>
        </div>

        {/* Repositórios */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>Repositórios Recentes</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {repos.map(repo => (
              <div key={repo.id} style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '15px',
                background: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ margin: '0 0 8px 0', color: '#3498db' }}>
                      <a 
                        href={repo.html_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ textDecoration: 'none', color: 'inherit' }}
                      >
                        {repo.name}
                      </a>
                    </h4>
                    <p style={{ margin: 0, color: '#7f8c8d', fontSize: '14px' }}>
                      {repo.description || 'Sem descrição'}
                    </p>
                  </div>
                  <span style={{
                    background: repo.fork ? '#9b59b6' : '#2ecc71',
                    color: 'white',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '12px'
                  }}>
                    {repo.fork ? 'Fork' : 'Próprio'}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '15px', marginTop: '10px', fontSize: '12px', color: '#7f8c8d' }}>
                  <span>⭐ {repo.stargazers_count}</span>
                  <span>🍴 {repo.forks_count}</span>
                  <span>📅 {new Date(repo.updated_at).toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div style={{ marginTop: '30px' }}>
        <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>Ações Rápidas</h3>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <button 
            onClick={() => navigate('/users')}
            style={{
              padding: '12px 20px',
              background: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            👥 Gerenciar Usuários
          </button>
          <button 
            onClick={() => navigate('/treinamentos')}
            style={{
              padding: '12px 20px',
              background: '#2ecc71',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            📚 Ver Treinamentos
          </button>
          <button 
            onClick={() => navigate('/novo-treinamento')}
            style={{
              padding: '12px 20px',
              background: '#e67e22',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            ➕ Novo Treinamento
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
