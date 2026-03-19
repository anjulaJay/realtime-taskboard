const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// Socket.io setup
const io = new Server(server, {
  cors: {
    origin: "http://localhost:27017", // Frontend running on this port
    methods: ["GET", "POST"],
  },
});

// MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/taskboard") // Local DB
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Task Schema
const TaskSchema = new mongoose.Schema({
  content: String,
  status: String, // 'todo', 'doing', 'done'
});
const Task = mongoose.model("Task", TaskSchema);

// Real-time Logic
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // this triger when user move task from one column to another column
  socket.on("task-moved", async (data) => {
    // updaete the task status in the database
    await Task.findByIdAndUpdate(data.id, { status: data.newStatus });

    //
    socket.broadcast.emit("board-updated", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});

// API to get all tasks from
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});
