import React, { useEffect, useState } from 'react'
import './taskTable.css'

const TaskTable = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token') // Make sure the token is stored correctly

    fetch('http://localhost:5051//task/get', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}
        ` // FIXED: Template literal for token
      }
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch tasks')
        }
        return response.json()
      })
      .then((data) => {
        setTasks(data.data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <div className="task-table-container">
      <h2>Task List</h2>

      <div style={{ textAlign: 'right', marginBottom: '10px' }}>
        <button className="add-button" onClick={() => alert('Add Task logic here')}>
          Add Task
        </button>
      </div>

      {loading && <p>Loading tasks...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <table className="task-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Story Point</th>
              <th>Created By</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length > 0 ? (
              tasks.map((task, index) => (
                <tr key={index}>
                  <td>{task.name}</td>
                  <td>{task.description}</td>
                  <td>{new Date(task.startDate).toLocaleDateString()}</td>
                  <td>{new Date(task.endDate).toLocaleDateString()}</td>
                  <td>{task.storyPoint}</td>
                  <td>{task.createdBy}</td>
                  <td>
                    <button
                      className="edit-button"
                      onClick={() => alert(`Edit Task ID: ${task.id}`)} // FIXED
                    >
                      Edit
                    </button>
                    <button
                      className="delete-button"
                      onClick={() => alert(`Delete Task ID: ${task.id}`)} // FIXED
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No tasks found.</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default TaskTable
