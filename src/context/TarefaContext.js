import { createContext, useContext, useReducer } from 'react';

// Estado inicial
const initialState = {
  tarefas: [],
  filtro: 'todas'
};

// Ações
const ACOES = {
  ADICIONAR_TAREFA: 'ADICIONAR_TAREFA',
  ALTERNAR_CONCLUIDA: 'ALTERNAR_CONCLUIDA',
  DEFINIR_FILTRO: 'DEFINIR_FILTRO'
};

// Reducer
function tarefaReducer(estado, acao) {
  switch (acao.type) {
    case ACOES.ADICIONAR_TAREFA:
      const novaTarefa = {
        id: Date.now(),
        texto: acao.payload,
        concluida: false
      };
      return {
        ...estado,
        tarefas: [...estado.tarefas, novaTarefa]
      };

    case ACOES.ALTERNAR_CONCLUIDA:
      return {
        ...estado,
        tarefas: estado.tarefas.map(tarefa =>
          tarefa.id === acao.payload
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
        )
      };

    case ACOES.DEFINIR_FILTRO:
      return {
        ...estado,
        filtro: acao.payload
      };

    default:
      return estado;
  }
}

const TarefaContext = createContext();

export function TarefaProvider({ children }) {
  const [estado, dispatch] = useReducer(tarefaReducer, initialState);

  return (
    <TarefaContext.Provider value={{ estado, dispatch }}>
      {children}
    </TarefaContext.Provider>
  );
}

// Hook personalizado
export function useTarefa() {
  const context = useContext(TarefaContext);
  if (!context) {
    throw new Error('useTarefa deve ser usado dentro de um TarefaProvider');
  }
  return context;
}