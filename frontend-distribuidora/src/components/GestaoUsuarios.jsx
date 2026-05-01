import React, { useState, useEffect } from 'react';

export default function GestaoUsuarios({ usuarioLogado }) {
  const [usuarios, setUsuarios] = useState([]);
  const [mensagem, setMensagem] = useState({ texto: '', tipo: '' });

  const carregarUsuarios = () => {
    fetch('http://localhost:8080/api/usuarios')
      .then(res => res.json())
      .then(setUsuarios)
      .catch(err => console.error("Erro ao carregar usuários", err));
  };

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const deletarUsuario = (id, login) => {
    if (login === 'admin') {
      setMensagem({ texto: '❌ O administrador principal não pode ser removido.', tipo: 'erro' });
      return;
    }

    if (window.confirm(`Deseja realmente remover o usuário "${login}"?`)) {
      fetch(`http://localhost:8080/api/usuarios/${id}`, { method: 'DELETE' })
        .then(async (res) => {
          if (res.ok) {
            setMensagem({ texto: '✅ Usuário removido com sucesso.', tipo: 'sucesso' });
            carregarUsuarios();
          } else {

            const erroNoBackend = await res.text();
            setMensagem({ texto: `❌ ${erroNoBackend}`, tipo: 'erro' });
          }
        })
        .catch(() => setMensagem({ texto: '❌ Erro ao comunicar com o servidor.', tipo: 'erro' }));
    }
  };

  return (
    <div>
      <h3>Gerenciamento de Acessos (Admin)</h3>

      {mensagem.texto && (
        <div style={{
          padding: '10px', marginBottom: '15px', borderRadius: '4px',
          backgroundColor: mensagem.tipo === 'sucesso' ? '#d4edda' : '#f8d7da',
          color: mensagem.tipo === 'sucesso' ? '#155724' : '#721c24',
          border: `1px solid ${mensagem.tipo === 'sucesso' ? '#c3e6cb' : '#f5c6cb'}`
        }}>
          {mensagem.texto}
        </div>
      )}

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Login</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nome}</td>
              <td>{u.login}</td>
              <td>
                <button 
                  onClick={() => deletarUsuario(u.id, u.login)}
                  style={{ backgroundColor: u.login === 'admin' ? '#ccc' : '#dc3545', cursor: u.login === 'admin' ? 'not-allowed' : 'pointer' }}
                  disabled={u.login === 'admin'}
                >
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}