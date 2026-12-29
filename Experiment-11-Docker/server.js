const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/dockerDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const Student = mongoose.model("Student", new mongoose.Schema({
  name: String,
  rollNo: Number,
  department: String
}));

app.get("/", (req, res) => {
  res.send("Node.js application running inside Docker!");
});

app.get("/students", async (req, res) => {
  res.json(await Student.find());
});

app.post("/students", async (req, res) => {
  res.status(201).json(await Student.create(req.body));
});

app.listen(8000, "0.0.0.0", () => {
  console.log("Server running on port 8000");
});