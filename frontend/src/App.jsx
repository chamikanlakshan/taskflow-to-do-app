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
      headers: {'Content-Type' : 'application/json' },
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
      headers: { 'Content-Type' : 'application/json'
      },
      body: JSON.stringify({ completed: !task.completed })
    })
    .then((res) => res.json())
    .then((updatedTask) =>{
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

  return (
    <>
    <div className='div-container'>
      <div className='input-container'>
        <form onSubmit={handleSubmit}>
          <div className='mb-3'>
            <label htmlFor='input-task' className='form-label text-white fw-medium'>
            Type Your Task
            </label>
            <input className='form-control rounded-3' id='input-task' value={task} onChange={(e) => setTask(e.target.value)} />
          </div>
            <div>
              <button className='btn btn-primary fw-normal rounded-3' type='submit'>
              Add to-do
              </button>
            </div>
          </form>
      </div>
      {taskList.length !== 0 && (
        <>
          <div className='task-container overflow-y-auto custom-scroll pe-2'>
            {taskList.map((task) => (
              <div className='form-check' key={task.id}>
                <input className='form-check-input me-1' type='checkbox' id={`task-${task.id}`} checked={task.completed} onChange={() => handleToggle(task)}/>
                <label className='form-check-label text-white' htmlFor={`task-${task.id}`}>{task.title}
                </label>
             </div>
            ))}
          </div>
          <div className='position-absolute bottom-0 end-0 me-5 mb-2'>
            <button className='btn btn-danger btn-sm rounded-3' type='button' onClick={handleClearAll}>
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
