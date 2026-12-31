import { useState, useEffect } from 'react'
import './styles.css'

function App() {
  const [task, setTask] = useState('')

  const [taskList, setTaskList] = useState([])

  const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

  useEffect(() => {
    fetch(`${API_URL}/api/tasks/`)
      .then((res) => res.json())
      .then((tasks) => setTaskList(tasks))
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    if (!task.trim()) return

    fetch(`${API_URL}/api/tasks/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: task })
    })
      .then((res) => res.json())
      .then((newTask) => {
        setTaskList((prev) => [...prev, newTask])
        setTask('')
      }
      )
  }

  function handleToggle(task) {
    fetch(`${API_URL}/api/tasks/${task.id}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ completed: !task.completed })
    })
      .then((res) => res.json())
      .then((updatedTask) => {
        setTaskList((prev) => prev.map((item) =>
        (item.id ===
          updatedTask.id ? updatedTask : item)))
      })
  }
  function handleClearAll() {
    fetch(`${API_URL}/api/tasks/clear/`, {
      method: 'DELETE',
    }).then(() => setTaskList([]))
  }

  function handleDelete(id) {
    fetch(`${API_URL}/api/tasks/${id}/`, {
      method: 'DELETE',
    }).then(() => {
      setTaskList((prev) => prev.filter((item) => item.id !== id))
    })
  }

  const completedCount = taskList.filter((t) => t.completed).length

  return (
    <>
      <div className='div-container'>
        <div className='d-flex justify-content-between align-items-center mb-3'>
          <h1 className='h3 fw-bold '>TaskFlow</h1>
          {taskList.length > 0 && (
            <span className='task-badge'>
              {completedCount} / {taskList.length}
            </span>
          )}
        </div>
        <label htmlFor='input-task' className='form-label text-white fw-medium'>
          What's on your list?
        </label>
        <form className='d-flex gap-2 mb-4' onSubmit={handleSubmit}>
          <input className='form-control task-input' id='input-task' value={task} onChange={(e) => setTask(e.target.value)} />
          <div>
            <button className='btn add-btn fw-medium rounded-3 px-4 flex-shrink-0' type='submit'>
              Add
            </button>
          </div>
        </form>
        {taskList.length === 0 ? (
          <p className='text-light text-center py-4 mb-0 opacity-75'>
            Add a task to get started.
          </p>
        ) : (
          <>
            <div className='task-container custom-scroll pe-2'>
              {taskList.map((task) => (
                <div className='task-item' key={task.id}>
                  <div className='form-check mb-0 text-start'>
                    <input className='form-check-input me-1' type='checkbox' id={`task-${task.id}`} checked={task.completed} onChange={() => handleToggle(task)} />
                    <label className={`form-check-label task-label ${task.completed ? 'task-completed' : ''}`} htmlFor={`task-${task.id}`}>{task.title}
                    </label>
                  </div>
                  <button className='delete-btn' type='button' aria-label='Delete task' onClick={() => handleDelete(task.id)}>
                    &times;
                  </button>
                </div>
              ))}
            </div>
            <div className='d-flex justify-content-between align-items-center mt-4 pt-3 border-top border-light border-opacity-25'>
              <small className='text-light opacity-75'>
                {taskList.length - completedCount} remaining
              </small>
              <button className='btn btn-sm rounded-3 clear-btn' type='button' onClick={handleClearAll}>
                Clear All
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default App
