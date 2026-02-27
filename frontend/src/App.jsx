import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [tasks, setTasks] = useState([])
  const [novoTitulo, setNovoTitulo] = useState("")
  const API_URL = 'https://localhost:7173/api/tasks'

  const carregarTarefas = async () => {
    try {
      const resposta = await axios.get(API_URL)
      setTasks(resposta.data)
    } catch (erro) {
      console.error("Erro ao carregar:", erro)
    }
  }

  const adicionarTarefa = async () => {
    if (novoTitulo.trim() === "") return
    try {
      await axios.post(API_URL, { title: novoTitulo, isCompleted: false })
      setNovoTitulo("")
      carregarTarefas()
    } catch (erro) {
      console.error("Erro ao adicionar:", erro)
    }
  }

  const deletarTarefa = async (id) => {
    if (window.confirm("Deseja realmente excluir esta tarefa?")) {
      try {
        await axios.delete(`${API_URL}/${id}`)
        carregarTarefas()
      } catch (erro) {
        console.error("Erro ao deletar:", erro)
      }
    }
  }

  const alternarStatus = async (tarefa) => {
    try {
      await axios.put(`${API_URL}/${tarefa.id}`, {
        id: tarefa.id,
        title: tarefa.title,
        isCompleted: !tarefa.isCompleted
      })
      carregarTarefas()
    } catch (erro) {
      console.error("Erro ao atualizar:", erro)
    }
  }

  useEffect(() => {
    carregarTarefas()
  }, [])

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>📌 Task Manager</h1>
        
        <div style={styles.inputGroup}>
          <input 
            type="text" 
            placeholder="O que vamos fazer hoje?" 
            value={novoTitulo}
            onChange={(e) => setNovoTitulo(e.target.value)}
            style={styles.input}
            onKeyPress={(e) => e.key === 'Enter' && adicionarTarefa()}
          />
          <button onClick={adicionarTarefa} style={styles.addButton}>
            +
          </button>
        </div>

        <div style={styles.taskList}>
          {tasks.map(t => (
            <div key={t.id} style={styles.taskItem}>
              <div style={styles.taskInfo} onClick={() => alternarStatus(t)}>
                <div style={t.isCompleted ? styles.checkOn : styles.checkOff}>
                  {t.isCompleted && "✓"}
                </div>
                <span style={{ 
                  ...styles.taskText, 
                  textDecoration: t.isCompleted ? 'line-through' : 'none',
                  color: t.isCompleted ? '#a0aec0' : '#2d3748'
                }}>
                  {t.title}
                </span>
              </div>
              <button onClick={() => deletarTarefa(t.id)} style={styles.deleteButton}>
                🗑️
              </button>
            </div>
          ))}
        </div>

        {tasks.length === 0 && (
          <p style={styles.emptyText}>Tudo limpo por aqui! ✨</p>
        )}
      </div>
    </div>
  )
}

// OBJETO DE ESTILOS (Para deixar o código limpo)
const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f0f4f8',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  card: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
    width: '100%',
    maxWidth: '450px',
  },
  title: {
    textAlign: 'center',
    color: '#2d3748',
    marginBottom: '30px',
    fontSize: '28px',
  },
  inputGroup: {
    display: 'flex',
    gap: '10px',
    marginBottom: '25px',
  },
  input: {
    flex: 1,
    padding: '12px 15px',
    borderRadius: '8px',
    border: '2px solid #e2e8f0',
    outline: 'none',
    fontSize: '16px',
    transition: 'border 0.2s',
  },
  addButton: {
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    width: '45px',
    fontSize: '24px',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  taskList: {
    maxHeight: '400px',
    overflowY: 'auto',
  },
  taskItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    backgroundColor: '#fff',
    border: '1px solid #edf2f7',
    borderRadius: '10px',
    marginBottom: '10px',
    transition: 'all 0.2s',
  },
  taskInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    flex: 1,
  },
  checkOff: {
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    border: '2px solid #cbd5e0',
  },
  checkOn: {
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    backgroundColor: '#48bb78',
    color: 'white',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '14px',
    border: '2px solid #48bb78',
  },
  taskText: {
    fontSize: '16px',
    fontWeight: '500',
  },
  deleteButton: {
    background: 'none',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '5px',
    opacity: 0.6,
  },
  emptyText: {
    textAlign: 'center',
    color: '#a0aec0',
    marginTop: '20px',
  }
}

export default App