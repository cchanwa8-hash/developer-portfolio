import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('taskflow-tasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  const [newTask, setNewTask] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask(e) {
    e.preventDefault()

    if (!newTask.trim()) return

    const task = {
      id: Date.now(),
      title: newTask.trim(),
      completed: false
    }

    setTasks([...tasks, task])
    setNewTask('')
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ))
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  function editTask(id) {
    const currentTask = tasks.find(task => task.id === id)
    const updatedTitle = prompt('Edit your task:', currentTask.title)

    if (updatedTitle && updatedTitle.trim()) {
      setTasks(tasks.map(task =>
        task.id === id
          ? { ...task, title: updatedTitle.trim() }
          : task
      ))
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const completedCount = tasks.filter(task => task.completed).length

  return (
    <div className="app">
      <header className="header">
        <h1>Task<span>Flow.</span></h1>
        <p>Make space for what matters.</p>
      </header>

      <main className="container">
        <section className="summary">
          <div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div>
            <p>Completed</p>
            <h2>{completedCount}</h2>
          </div>

          <div>
            <p>Remaining</p>
            <h2>{tasks.length - completedCount}</h2>
          </div>
        </section>

        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            placeholder="What needs to get done?"
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
          />

          <button type="submit">Add Task +</button>
        </form>

        <div className="filters">
          {['all', 'active', 'completed'].map(option => (
            <button
              key={option}
              className={filter === option ? 'selected' : ''}
              onClick={() => setFilter(option)}
            >
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </button>
          ))}
        </div>

        <section className="task-list">
          {filteredTasks.length === 0 ? (
            <p className="empty">
              No tasks here yet. Add something to get started.
            </p>
          ) : (
            filteredTasks.map(task => (
              <div className="task-card" key={task.id}>
                <div className="task-info">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />

                  <span className={task.completed ? 'done' : ''}>
                    {task.title}
                  </span>
                </div>

                <div className="task-actions">
                  <button onClick={() => editTask(task.id)}>Edit</button>
                  <button onClick={() => deleteTask(task.id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </section>
      </main>

      <footer>TaskFlow · Built with React</footer>
    </div>
  )
}

export default App
