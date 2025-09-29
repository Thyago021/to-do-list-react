import React, { useState } from "react"; // Importa o React e o hook useState
import TaskList from "./components/TaskList"; // Importa o componente que mostra a lista de tarefas
import "./App.css"; // Importa os estilos CSS

function App() {
  /* Estado que guarda todas as tarefas (começa vazio) */
  const [tasks, setTasks] = useState([]);

  /* Estado que guarda o texto digitado no input */
  const [newTask, setNewTask] = useState("");

  /* Função para adicionar nova tarefa */
  const addTask = (e) => {
    e.preventDefault(); // Evita o recarregamento da página
    if (!newTask.trim()) return; // Se o campo estiver vazio, não faz nada

    const task = {
      id: Date.now(), // Gera um ID único baseado no tempo atual
      title: newTask, // Texto da tarefa
      done: false, // Começa como "não concluída"
    };

    setTasks([...tasks, task]); // Adiciona a nova tarefa ao array existente
    setNewTask(""); // Limpa o campo de texto
  };

  /* Função para marcar/desmarcar tarefa como concluída */
  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t // Se o id bater, inverte o "done"
      )
    );
  };

  /* Função para excluir tarefa */
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id)); // Remove a tarefa filtrando pelo id
  };

  /* Função para editar tarefa */
  const editTask = (id, newTitle) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, title: newTitle } : t // Se o id bater, muda o título
      )
    );
  };

  return (
    <div className="app-container">
      <h1>Lista de Tarefas</h1>

      {/* Formulário para adicionar tarefas */}
      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          placeholder="Digite uma tarefa..."
          value={newTask} // O valor do input vem do estado newTask
          onChange={(e) => setNewTask(e.target.value)} // Atualiza o estado quando digita
        />
        <button type="submit">Adicionar</button>
      </form>

      {/* Passa as tarefas e funções como props para o componente TaskList */}
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  );
}

export default App; // Exporta o componente para ser usado no index.js
