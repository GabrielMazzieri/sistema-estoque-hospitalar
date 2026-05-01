import React, { useState, useEffect, useCallback, useRef } from 'react';

export default function CadastroInsumos() {
  const [insumos, setInsumos] = useState([]);
  const [busca, setBusca] = useState('');

  const jaExecutouAlerta = useRef(false);

  const [formulario, setFormulario] = useState({
    id: '',
    nome: '',
    caracteristicas: '',
    quantidadeAtual: '',
    estoqueMinimo: '',
    validade: ''
  });

  const carregarInsumos = useCallback(() => {
    fetch(`http://localhost:8080/api/insumos?busca=${busca}`)
      .then(res => res.json())
      .then(setInsumos)
      .catch(err => console.error("Erro ao buscar insumos", err));
  }, [busca]);

  useEffect(() => {
    carregarInsumos();
  }, [carregarInsumos]);

  const jaBuscouAlertas = useRef(false);

  useEffect(() => {
    if (jaBuscouAlertas.current) return;
    jaBuscouAlertas.current = true;

    const carregarAlertas = async () => {
      try {
        const [estoqueRes, validadeRes] = await Promise.all([
          fetch("http://localhost:8080/api/insumos/alertas/estoque"),
          fetch("http://localhost:8080/api/insumos/alertas/validade")
        ]);

        const estoque = await estoqueRes.json();
        const validade = await validadeRes.json();

        if (estoque.length > 0) {
          alert(`⚠ ${estoque.length} insumo(s) com estoque baixo`);
        }

        if (validade.length > 0) {
          alert(`⚠ ${validade.length} insumo(s) vencidos`);
        }

      } catch (err) {
        console.error("Erro ao buscar alertas", err);
      }
    };

    carregarAlertas();
  }, []);

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formulario.nome || !formulario.caracteristicas || !formulario.quantidadeAtual || !formulario.estoqueMinimo || !formulario.validade) {
      alert('Todos os campos são obrigatórios!');
      return;
    }

    const metodo = formulario.id ? 'PUT' : 'POST';
    const url = formulario.id
      ? `http://localhost:8080/api/insumos/${formulario.id}`
      : 'http://localhost:8080/api/insumos';

    fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formulario)
    })
      .then(res => {
        if (res.ok) {
          alert(formulario.id ? 'Insumo atualizado!' : 'Insumo cadastrado com sucesso!');

          setFormulario({
            id: '',
            nome: '',
            caracteristicas: '',
            quantidadeAtual: '',
            estoqueMinimo: '',
            validade: ''
          });

          carregarInsumos();
        } else {
          alert('Erro ao salvar no banco de dados.');
        }
      })
      .catch(() => alert('Erro de conexão com o servidor.'));
  };

  const deletarInsumo = (id) => {
    if (window.confirm('Deseja realmente excluir?')) {
      fetch(`http://localhost:8080/api/insumos/${id}`, { method: 'DELETE' })
        .then(() => carregarInsumos());
    }
  };

  return (
    <div>
      <h3>Cadastro de Insumos</h3>

      <form onSubmit={handleSubmit}>
        <input name="nome" placeholder="Nome" value={formulario.nome} onChange={handleChange} />
        <input name="caracteristicas" placeholder="Características" value={formulario.caracteristicas} onChange={handleChange} />
        <input name="quantidadeAtual" type="number" placeholder="Quantidade Atual" value={formulario.quantidadeAtual} onChange={handleChange} />
        <input name="estoqueMinimo" type="number" placeholder="Estoque Mínimo" value={formulario.estoqueMinimo} onChange={handleChange} />
        <input name="validade" type="date" value={formulario.validade} onChange={handleChange} />

        <button type="submit">
          {formulario.id ? 'Atualizar' : 'Salvar'}
        </button>
      </form>

      <input
        placeholder="Buscar insumo..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Características</th>
            <th>Qtd</th>
            <th>Mínimo</th>
            <th>Validade</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {insumos.map(i => (
            <tr key={i.id}>
              <td>{i.id}</td>
              <td>{i.nome}</td>
              <td>{i.caracteristicas}</td>
              <td>{i.quantidadeAtual}</td>
              <td>{i.estoqueMinimo}</td>
              <td>{i.validade}</td>
              <td>
                <button onClick={() => setFormulario(i)}>Editar</button>
                <button onClick={() => deletarInsumo(i.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}