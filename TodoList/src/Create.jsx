import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const Create = ({ onTaskAdded }) => {
    const [task, setTask] = useState('');

    const handleAddTask = () => {

        if (task.trim() === '') return;
        
        axios.post('http://localhost:3001/add', {task: task})
        .then((response) => {
            setTask(''); // Clear input after successful add
            if (onTaskAdded) onTaskAdded(); // Refresh the list
        })
        .catch((error) => {
            console.error('There was an error!', error);
        });
        
    }
  return (
    <div className="create-task">
      <input 
        type="text" 
        placeholder="Add a new task..." 
        className="task-input"
        onChange={(e) => setTask(e.target.value)}
        value={task}
      />
      <button 
        type="button" 
        className="add-button"
        onClick={handleAddTask}
      >
        Add Task
      </button>
    </div>
  )
}

export default Create
