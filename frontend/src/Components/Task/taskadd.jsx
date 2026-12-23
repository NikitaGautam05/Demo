import React, { useState } from 'react';
import './TaskForm.css';

const TaskForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    storyPoint: '',
    createdBy: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataToSend = {
      Name: formData.name,
      Description: formData.description,
      StartDate: new Date(formData.startDate),
      EndDate: new Date(formData.endDate),
      StoryPoint: parseInt(formData.storyPoint),
      CreatedBy: formData.createdBy
    };

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5104/task/addtask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}` // ✅ Fixed here
        },
        body: JSON.stringify(dataToSend)
      });

      if (response.ok) {
        alert('Task created successfully!');
      } else {
        alert('Failed to create task.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred.');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label>
        Name:
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
      </label>

      <label>
        Description:
        <textarea name="description" value={formData.description} onChange={handleChange} required />
      </label>

      <label>
        Start Date:
        <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />
      </label>

      <label>
        End Date:
        <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required />
      </label>

      <label>
        Story Point:
        <input type="number" name="storyPoint" value={formData.storyPoint} onChange={handleChange} required />
      </label>

      <label>
        Created By:
        <input type="text" name="createdBy" value={formData.createdBy} onChange={handleChange} required />
      </label>

      <button type="submit">Submit</button>
    </form>
  );
};

export default TaskForm;
