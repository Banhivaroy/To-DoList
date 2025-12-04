const mongoose = require("mongoose");
const connectDB = async () =>{
    try{
        mongoose.connect("mongodb://127.0.0.1:27017/taskDB");
        console.log("mongodb connected");
    }
    catch(err){
        console.log(err.msg);
        process.exit(1)
    }
}

module.exports = connectDB;