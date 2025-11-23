import React, { useState } from 'react';
import { TarefaProvider, useTarefa } from './context/TarefaContext';
import ListaDeTarefas from './components/ListaTarefa';

// Componente interno para adicionar tarefas e filtros
function GerenciadorTarefas() {
  const [textoTarefa, setTextoTarefa] = useState('');
  const { estado, dispatch } = useTarefa();

  const handleAdicionarTarefa = (e) => {
    e.preventDefault();
    if (textoTarefa.trim()) {
      dispatch({ type: 'ADICIONAR_TAREFA', payload: textoTarefa.trim() });
      setTextoTarefa('');
    }
  };

  const handleDefinirFiltro = (filtro) => {
    dispatch({ type: 'DEFINIR_FILTRO', payload: filtro });
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Gerenciador de Tarefas</h1>
      <form onSubmit={handleAdicionarTarefa} style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={textoTarefa}
            onChange={(e) => setTextoTarefa(e.target.value)}
            placeholder="Digite uma nova tarefa..."
            style={{
              flex: 1,
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '16px'
            }}
          />
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Adicionar
          </button>
        </div>
      </form>

      {/* Filtros */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button
          onClick={() => handleDefinirFiltro('todas')}
          style={{
            padding: '8px 16px',
            backgroundColor: estado.filtro === 'todas' ? '#007bff' : '#f8f9fa',
            color: estado.filtro === 'todas' ? 'white' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Todas ({estado.tarefas.length})
        </button>
        <button
          onClick={() => handleDefinirFiltro('pendentes')}
          style={{
            padding: '8px 16px',
            backgroundColor: estado.filtro === 'pendentes' ? '#007bff' : '#f8f9fa',
            color: estado.filtro === 'pendentes' ? 'white' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Pendentes ({estado.tarefas.filter(t => !t.concluida).length})
        </button>
        <button
          onClick={() => handleDefinirFiltro('concluidas')}
          style={{
            padding: '8px 16px',
            backgroundColor: estado.filtro === 'concluidas' ? '#007bff' : '#f8f9fa',
            color: estado.filtro === 'concluidas' ? 'white' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Concluídas ({estado.tarefas.filter(t => t.concluida).length})
        </button>
      </div>

      {/* Lista de tarefas */}
      <ListaDeTarefas />
    </div>
  );
}

// Componente App principal
function App() {
  return (
    <TarefaProvider>
      <GerenciadorTarefas />
    </TarefaProvider>
  );
}

export default App;