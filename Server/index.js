const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const TodoModel = require('./Models/Todo'); 

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 3001;

mongoose.connect('mongodb://localhost:27017/todolist')


app.post('/add', (req, res) => {
    const task = req.body.task;

    //by using todo schema storing data in mongodb
    TodoModel.create({
        task: task
    }).then (result => {
        res.json(result);
    }).catch (err => {
        res.status(500).json({error: 'Failed to add task'});
    });

})

app.get('/get', (req, res) => {
    TodoModel.find().then(result => {
        res.json(result);
    }).catch(err => {
        res.status(500).json({error: 'Failed to fetch tasks'});
    });
});



// Toggle completed status
app.put('/update/:id', (req, res) => {
    const id = req.params.id;

    // First find the current todo to get its completed status
    TodoModel.findById(id)
        .then(todo => {
            if (!todo) {
                return res.status(404).json({ error: 'Todo not found' });
            }
            
            // Toggle the completed status
            const newCompletedStatus = !todo.completed;
            
            // Update the todo with the new completed status
            
            return TodoModel.findByIdAndUpdate(id, { completed: newCompletedStatus }, { new: true });
        })
        .then(updatedTodo => {
            res.json(updatedTodo);
        })
        .catch(err => {
            res.status(500).json({ error: 'Failed to toggle task completion' });
        });
});

// Delete a todo
app.delete('/delete/:id', (req, res) => {
    const id = req.params.id;

    TodoModel.findByIdAndDelete(id)
        .then(deletedTodo => {
            if (!deletedTodo) {
                return res.status(404).json({ error: 'Todo not found' });
            }
            res.json({ message: 'Todo deleted successfully', deletedTodo });
        })
        .catch(err => {
            res.status(500).json({ error: 'Failed to delete task' });
        });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});