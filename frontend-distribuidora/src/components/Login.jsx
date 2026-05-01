import React, { useState } from 'react';

export default function Login({ onLogin }) {
  // Controle para saber se estamos na tela de Login ou de Cadastro
  const [isCadastro, setIsCadastro] = useState(false);
  
  const [nome, setNome] = useState('');
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState({ texto: '', tipo: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setMensagem({ texto: '', tipo: '' });

    if (isCadastro) {
      // ---------------- MODO CADASTRO ----------------
      if (!nome || !login || !senha) {
        setMensagem({ texto: 'Preencha todos os campos para cadastrar.', tipo: 'erro' });
        return;
      }

      fetch('http://localhost:8080/api/usuarios/cadastrar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, login, senha })
      })
      .then(async (res) => {
        if (res.ok) {
          setMensagem({ texto: '✅ Usuário cadastrado com sucesso! Agora você pode fazer o login.', tipo: 'sucesso' });
          setIsCadastro(false); // Volta para a tela de login
          setNome('');
          setSenha(''); 
          // O campo login continua preenchido para facilitar o acesso logo em seguida
        } else {
          const text = await res.text();
          setMensagem({ texto: `❌ ${text}`, tipo: 'erro' });
        }
      })
      .catch(() => setMensagem({ texto: '❌ Erro de conexão com o servidor.', tipo: 'erro' }));

    } else {
      // ---------------- MODO LOGIN ----------------
      if (!login || !senha) {
        setMensagem({ texto: 'Preencha usuário e senha.', tipo: 'erro' });
        return;
      }

      fetch('http://localhost:8080/api/usuarios/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login, senha })
      })
      .then(async (res) => {
        if (res.ok) {
          const usuarioLogado = await res.json();
          onLogin(usuarioLogado); // Envia o usuário real (com ID e Nome do banco) para o App.jsx
        } else {
          const text = await res.text();
          setMensagem({ texto: `❌ ${text}`, tipo: 'erro' });
        }
      })
      .catch(() => setMensagem({ texto: '❌ Erro de conexão com o banco de dados.', tipo: 'erro' }));
    }
  };

  return (
    <div className="container-login" style={{ maxWidth: '400px', margin: '50px auto', padding: '30px', background: 'white', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center' }}>
        {isCadastro ? 'Criar Nova Conta' : 'Acesso ao Sistema'}
      </h2>

      {mensagem.texto && (
        <div style={{
          padding: '10px',
          marginBottom: '15px',
          borderRadius: '4px',
          backgroundColor: mensagem.tipo === 'sucesso' ? '#d4edda' : '#f8d7da',
          color: mensagem.tipo === 'sucesso' ? '#155724' : '#721c24',
          border: `1px solid ${mensagem.tipo === 'sucesso' ? '#c3e6cb' : '#f5c6cb'}`,
          fontSize: '14px',
          textAlign: 'center'
        }}>
          {mensagem.texto}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
        
        {/* O campo Nome só aparece se estiver no modo Cadastro */}
        {isCadastro && (
          <div style={{ marginBottom: '10px' }}>
            <label>Nome Completo:</label>
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
          </div>
        )}

        <div style={{ marginBottom: '10px' }}>
          <label>Usuário (Login):</label>
          <input type="text" value={login} onChange={(e) => setLogin(e.target.value)} required />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>Senha:</label>
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </div>

        <button type="submit" style={{ padding: '10px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}>
          {isCadastro ? 'Cadastrar' : 'Entrar'}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button 
          onClick={() => {
            setIsCadastro(!isCadastro);
            setMensagem({ texto: '', tipo: '' });
          }} 
          style={{ background: 'none', border: 'none', color: '#0056b3', textDecoration: 'underline', cursor: 'pointer' }}
        >
          {isCadastro ? 'Já tenho uma conta. Fazer Login.' : 'Não tem conta? Cadastre-se agora.'}
        </button>
      </div>
    </div>
  );
}