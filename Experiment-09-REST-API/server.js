const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/FSD_Workshop")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const Student = mongoose.model("Student", new mongoose.Schema({
  name: String,
  rollNo: Number,
  department: String,
  year: Number
}));

app.get("/", (req, res) => {
  res.send("Student REST API is running");
});

app.get("/students", async (req, res) => {
  res.json(await Student.find());
});

app.post("/students", async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json(student);
});

app.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id, req.body, { new: true }
  );
  res.json(student);
});

app.delete("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted successfully", student });
});

app.listen(8000, () => {
  console.log("Server running on port 8000");
});