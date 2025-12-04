const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const cors = require("cors");
const connectDB = require("./DataBase/connections");
const routes = require("./Routes/routes")
app.use(express.json());
app.use(express.urlencoded({ extended: false}));
app.use("/",routes);
app.use(cors({
  origin: "http://localhost:5173",  // Your frontend port (React/Vite)
  methods: "GET,POST,PUT,DELETE",
  credentials: true
}));

connectDB();
app.listen(PORT,() => console.log(`server running on port ${PORT}`));