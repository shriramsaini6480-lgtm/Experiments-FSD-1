const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const Student = mongoose.model("Student", new mongoose.Schema({
  name: String,
  rollNo: Number,
  department: String,
  email: String
}));

app.get("/", (req, res) => {
  res.send("MERN Student Management API is running");
});

app.get("/students", async (req, res) => {
  res.json(await Student.find());
});

app.post("/students", async (req, res) => {
  res.status(201).json(await Student.create(req.body));
});

app.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id, req.body, { new: true }
  );
  res.json(student);
});

app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted successfully" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});