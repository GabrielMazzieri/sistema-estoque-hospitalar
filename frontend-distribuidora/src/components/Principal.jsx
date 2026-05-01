import React, { useState } from 'react';
import CadastroInsumos from './CadastroInsumos';
import GestaoMovimentacao from './GestaoMovimentacao';
import HistoricoMovimentacao from './HistoricoMovimentacao';
import GestaoUsuarios from './GestaoUsuarios';

export default function Principal({ usuario, onLogout }) {
  const [telaAtiva, setTelaAtiva] = useState('dashboard');

  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f0f0f0' }}>
        <h2>Painel Principal</h2>
        <div>
          <span style={{ marginRight: '15px' }}>Usuário: {usuario.nome}</span>
          <button onClick={onLogout}>Sair</button>
        </div>
      </header>

      {/* Menu de navegação atualizado */}
      <nav style={{ padding: '10px', marginBottom: '20px', display: 'flex', gap: '10px', background: '#e9ecef' }}>
        
        {/* NOVO BOTÃO PARA VOLTAR À TELA PRINCIPAL */}
        <button 
          onClick={() => setTelaAtiva('dashboard')}
          style={{ backgroundColor: telaAtiva === 'dashboard' ? '#333' : '#0056b3' }}
        >
          🏠 Início
        </button>

        <button onClick={() => setTelaAtiva('cadastro')}>Cadastro de Insumos</button>
        <button onClick={() => setTelaAtiva('gestao')}>Gestão de Movimentação</button>
        <button onClick={() => setTelaAtiva('historico')}>Histórico e Auditoria</button>
        {usuario && usuario.login === 'admin' && (
          <button 
            onClick={() => setTelaAtiva('usuarios')}
            style={{ backgroundColor: '#6f42c1', color: 'white' }}
          >
            👥 Gestão de Usuários
          </button>
        )}
      </nav>

      <main style={{ padding: '20px' }}>
        {telaAtiva === 'dashboard' && (
          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h3>Bem-vindo ao Sistema de Gestão do Almoxarifado</h3>
            <p>Selecione uma das opções no menu acima para gerenciar o estoque, registrar movimentações ou consultar o histórico.</p>
          </div>
        )}
        
        {telaAtiva === 'cadastro' && <CadastroInsumos />}
        {telaAtiva === 'gestao' && <GestaoMovimentacao usuario={usuario} />}
        {telaAtiva === 'historico' && <HistoricoMovimentacao />}
        {telaAtiva === 'usuarios' && usuario && usuario.login === 'admin' && (
          <GestaoUsuarios usuarioLogado={usuario} />
        )}
      </main>
    </div>
  );
}