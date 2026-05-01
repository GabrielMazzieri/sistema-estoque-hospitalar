import React, { useState, useEffect } from 'react';

export default function GestaoMovimentacao({ usuario }) {
  const [insumos, setInsumos] = useState([]);
  const [mensagem, setMensagem] = useState({ texto: '', tipo: '' });

  const [formulario, setFormulario] = useState({
    insumo_id: '',
    tipo: 'ENTRADA',
    quantidade: '',
    data_operacao: new Date().toISOString().substring(0, 10),
    finalidade: ''
  });

  const carregarInsumos = () => {
    fetch('http://localhost:8080/api/insumos')
      .then(res => res.json())
      .then(setInsumos);
  };

  useEffect(() => {
    carregarInsumos();
  }, []);

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
    setMensagem({ texto: '', tipo: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMensagem({ texto: '', tipo: '' });

    if (!formulario.insumo_id || !formulario.quantidade || !formulario.data_operacao) {
      setMensagem({ texto: 'Por favor, preencha todos os campos obrigatórios!', tipo: 'erro' });
      return;
    }

    if (formulario.tipo === 'SAIDA' && !formulario.finalidade) {
      setMensagem({ texto: 'A finalidade é obrigatória para registrar uma saída!', tipo: 'erro' });
      return;
    }

    const insumoSelecionado = insumos.find(i => i.id === parseInt(formulario.insumo_id));

    if (formulario.tipo === 'SAIDA' && parseInt(formulario.quantidade) > (insumoSelecionado.quantidadeAtual || 0)) {
      setMensagem({
        texto: `❌ Operação bloqueada! Você tentou retirar ${formulario.quantidade} unidades, mas o estoque de ${insumoSelecionado.nome} tem apenas ${insumoSelecionado.quantidadeAtual || 0}.`,
        tipo: 'erro'
      });
      return;
    }

    const payload = {
      insumo: { id: formulario.insumo_id },
      usuario: { id: usuario.id },
      tipo: formulario.tipo,
      quantidade: parseInt(formulario.quantidade),
      dataOperacao: formulario.data_operacao + 'T00:00:00',
      finalidade: formulario.tipo === 'SAIDA' ? formulario.finalidade : 'Reposição'
    };

    fetch('http://localhost:8080/api/movimentacoes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then((res) => {
      if (res.ok) {
        const acao = formulario.tipo === 'ENTRADA' ? 'adicionadas ao' : 'retiradas do';

        setMensagem({
          texto: `✅ Sucesso! ${formulario.quantidade} unidades foram ${acao} estoque de ${insumoSelecionado.nome}.`,
          tipo: 'sucesso'
        });

        setFormulario({
          ...formulario,
          quantidade: '',
          finalidade: ''
        });

        carregarInsumos();
      } else {
        res.text().then(text =>
          setMensagem({ texto: `❌ Erro do servidor: ${text}`, tipo: 'erro' })
        );
      }
    }).catch(() => {
      setMensagem({ texto: '❌ Erro de conexão com o banco de dados.', tipo: 'erro' });
    });
  };

  return (
    <div>
      <h3>Gestão de Movimentação</h3>

      {mensagem.texto && (
        <div
          style={{
            padding: '15px',
            marginBottom: '20px',
            borderRadius: '5px',
            maxWidth: '400px',
            backgroundColor: mensagem.tipo === 'sucesso' ? '#d4edda' : '#f8d7da',
            color: mensagem.tipo === 'sucesso' ? '#155724' : '#721c24',
            border: `1px solid ${mensagem.tipo === 'sucesso' ? '#c3e6cb' : '#f5c6cb'}`
          }}
        >
          {mensagem.texto}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          maxWidth: '400px',
          background: '#fff',
          padding: '20px',
          borderRadius: '5px',
          border: '1px solid #ccc',
          margin: '0 auto'
        }}
      >
        <label>Produto:</label>
        <select name="insumo_id" value={formulario.insumo_id} onChange={handleChange} required>
          <option value="">Selecione um insumo...</option>
          {insumos.map(insumo => (
            <option key={insumo.id} value={insumo.id}>
              {insumo.nome} - {insumo.caracteristicas} (Estoque: {insumo.quantidadeAtual || 0})
            </option>
          ))}
        </select>

        <label>Tipo de Movimentação:</label>
        <select name="tipo" value={formulario.tipo} onChange={handleChange}>
          <option value="ENTRADA">Entrada</option>
          <option value="SAIDA">Saída</option>
        </select>

        <label>Quantidade:</label>
        <input
          type="number"
          name="quantidade"
          value={formulario.quantidade}
          onChange={handleChange}
          required
          min="1"
        />

        <label>Data da Operação:</label>
        <input
          type="date"
          name="data_operacao"
          value={formulario.data_operacao}
          onChange={handleChange}
          required
        />

        {formulario.tipo === 'SAIDA' && (
          <>
            <label>Finalidade / Setor de Destino:</label>
            <input
              type="text"
              name="finalidade"
              value={formulario.finalidade}
              onChange={handleChange}
              required
              placeholder="Ex: UTI, Pronto Socorro..."
            />
          </>
        )}

        <button type="submit" style={{ marginTop: '15px' }}>
          Registrar Movimentação
        </button>
      </form>
    </div>
  );
}