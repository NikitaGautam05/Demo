import React from 'react'

const TaskListing = () => {
  const onClickDeleteBtn = (id) => {
    const token = localStorage.getItem('token');

    fetch('http://localhost:5104/task/delete/' + id, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`, // Fixed template literal
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to delete task');
        }
        return response.json();
      })
      .then((data) => {
        // Handle success (e.g., reload tasks or show message)
        console.log('Task deleted:', data);
      })
      .catch((err) => {
        console.error('Error deleting task:', err.message);
      });
  };

  return (
    <div>
      {/* Example button usage */}
      <button onClick={() => onClickDeleteBtn(1)}>Delete Task 1</button>
    </div>
  );
};

export default TaskListing;
