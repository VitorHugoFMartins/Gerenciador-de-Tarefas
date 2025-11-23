import { useTarefa } from '../context/TarefaContext';
import Tarefa from './Tarefa';

function ListaDeTarefas() {
  const { estado } = useTarefa();

  // Filtrar tarefas
  const tarefasFiltradas = estado.tarefas.filter(tarefa => {
    switch (estado.filtro) {
      case 'concluidas':
        return tarefa.concluida;
      case 'pendentes':
        return !tarefa.concluida;
      default:
        return true;
    }
  });

  if (tarefasFiltradas.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
        {estado.filtro === 'concluidas' && 'Nenhuma tarefa concluída'}
        {estado.filtro === 'pendentes' && 'Nenhuma tarefa pendente'}
        {estado.filtro === 'todas' && 'Nenhuma tarefa adicionada'}
      </div>
    );
  }

  return (
    <div>
      {tarefasFiltradas.map(tarefa => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </div>
  );
}

export default ListaDeTarefas;