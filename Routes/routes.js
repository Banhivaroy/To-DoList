const express = require("express");
const route = express.Router();
const mongoose =  require("mongoose");
const { getAllTasks,createTask,deleteTask } = require("../Controllers/taskController")
route.get("/api/tasks",getAllTasks);
route.post("/api/tasks",createTask);
route.delete("/api/tasks/:id",deleteTask)

module.exports = route;
