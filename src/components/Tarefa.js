import { useTarefa } from '../context/TarefaContext';

function Tarefa({ tarefa }) {
  const { dispatch } = useTarefa();

  const handleAlternarConcluida = () => {
    dispatch({ type: 'ALTERNAR_CONCLUIDA', payload: tarefa.id });
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px',
        border: '1px solid #ddd',
        margin: '5px 0',
        borderRadius: '4px',
        backgroundColor: tarefa.concluida ? '#f0f8f0' : 'white',
        textDecoration: tarefa.concluida ? 'line-through' : 'none'
      }}
    >
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={handleAlternarConcluida}
        style={{ marginRight: '10px' }}
      />
      <span>{tarefa.texto}</span>
    </div>
  );
}

export default Tarefa;