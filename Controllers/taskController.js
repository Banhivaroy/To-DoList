const Task = require("../DataBase/taskSchema")  
const mongoose = require("mongoose")
const call = require("../Routes/routes")
const getAllTasks = async (req,res) =>{
    try{
        const task = await Task.find();
        if(!task){
            res.status(404).json({msg:"no tasks yet"})
        }
        res.json(task);
    }
    catch(err){
        res.status(500).json({msg: err.msg})
    }
}
const createTask = async (req,res) =>{
    try{
    const {task,timeofDay} = req.body;
    if(!task || !timeofDay){
        res.status().json({msg: "all fields are required"});
    }
    const newTask = await Task.create({
        task,
        timeofDay
    })
    res.status(201).json({msg: "Task added"})
}
catch(err){
    res.status(500).json({msg:err.msg});
    console.log(err);
}
}

const deleteTask = async (req,res) => {
    const id = req.params.id;
    try{
    const deleted = await Task.findByIdAndDelete(id);
    if(!deleted){
        return res.status(400).json({msg: "task not found"})
    }
    res.status(200).json({msg: "task deleted"})
    }
    catch(err){
        console.log(err);
        res.status(500).json({msg: "internal server error"})
    }
}
module.exports = { getAllTasks,createTask,deleteTask } 