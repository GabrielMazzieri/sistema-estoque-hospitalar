import React, { useState, useEffect } from 'react';

export default function HistoricoMovimentacao() {
  const [historico, setHistorico] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/movimentacoes')
      .then(res => res.json())
      .then(data => setHistorico(data.reverse())); // Mostra os mais recentes primeiro
  }, []);

  return (
    <div>
      <h3>Histórico Detalhado de Movimentações</h3>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Data</th>
            <th>Produto</th>
            <th>Tipo</th>
            <th>Qtd</th>
            <th>Responsável</th>
            <th>Finalidade</th>
          </tr>
        </thead>
        <tbody>
          {historico.map(mov => (
            <tr key={mov.id}>
              <td>{new Date(mov.dataOperacao).toLocaleString()}</td>
              <td>{mov.insumo.nome}</td>
              <td style={{ color: mov.tipo === 'ENTRADA' ? 'green' : 'red' }}>{mov.tipo}</td>
              <td>{mov.quantidade}</td>
              <td>{mov.usuario.nome}</td>
              <td>{mov.finalidade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}