const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
    task: String,
    Date: { type: Date, default: Date.now },
    time: { type: String, default: new Date().toLocaleTimeString() }, //need PKT time
    completed: { type: Boolean, default: false }

});


const TodoModel = mongoose.model('Todos', TodoSchema);
module.exports = TodoModel;