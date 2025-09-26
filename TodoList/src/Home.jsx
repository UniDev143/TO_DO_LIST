import React , {useState , useEffect} from 'react'
import axios from 'axios'
import Create from './Create'
const Home = () => {
    const [todos, setTodos] = useState([]);

    const handleDelete = (id) => {
        axios.delete(`http://localhost:3001/delete/${id}`)
        .then((response) => {
            console.log('Task deleted successfully');
            fetchTodos();
        })
        .catch((error) => {
            console.error('There was an error deleting the task:', error);
        });
    };

    const handleCheckboxClick = (id) => {
        axios.put(`http://localhost:3001/update/${id}`)
        .then((response) => {
            console.log('Task' );
            // Refresh the list after updating
            fetchTodos();
        })
        .catch((error) => {
            console.error('There was an error:', error);
        });
    }
    
    const fetchTodos = () => {
        axios.get('http://localhost:3001/get')
        .then((response) => {
            setTodos(response.data);
        })
        .catch((error) => {
            console.error('There was an error!', error);
        });
    };
    
    useEffect(() => {
        fetchTodos();
    }, []);
  
  return (
    <div className="todo-container">
      <h2 className="todo-header">ToDO List</h2>
      <Create onTaskAdded={fetchTodos} />
      <div className="todo-list">
        {
          todos.length === 0 
          ?
          <p className="no-tasks">No tasks available</p>
          :
          todos.map((todo) => (
              <div key={todo._id} className="todo-item">


                <div className="todo-checkbox">
                  <input 
                    type="checkbox" 
                    id={`checkbox-${todo._id}`}
                    onClick={() => handleCheckboxClick(todo._id)}
                    checked={todo.completed || false}
                    className="checkbox"
                  />
                  <label htmlFor={`checkbox-${todo._id}`} className="checkbox-label"></label>
                </div>


                <div className="todo-content">
                  <span className="todo-task">{todo.task}</span>
                  <div className="todo-meta">
                    <span className="todo-date">{todo.Date}</span>
                    <span className="todo-time">{todo.time}</span>
                  </div>
                </div>
                <div className="todo-actions">
                  <button className="delete-button" onClick={() => handleDelete(todo._id)}>
                    Delete
                  </button>
                </div>
              </div>
          ))
        }
      </div>
    </div>
  )
}

export default Home
