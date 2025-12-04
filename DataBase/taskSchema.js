const mongoose = require("mongoose");

const taskSchema = mongoose.Schema({
    "timeofDay":{
        type: String,
        enum: ["morning","afternoon","night"],
        required: true
    },
    "task":{
        type: String,
        required: true,
    }
})
const Task = mongoose.model("Task",taskSchema);
module.exports = Task;