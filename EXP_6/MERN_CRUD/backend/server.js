const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(() => console.log("DB Connected"))
.catch(err => console.log("DB Connection Error:", err));

// Schema
const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
  mobile: String,
  department: String
});

const Student = mongoose.model("Student", StudentSchema);

// CREATE
app.post("/add", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ success: true, message: "Data Added" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ
app.get("/students", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

// DELETE
app.delete("/delete/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// UPDATE
app.put("/update/:id", async (req, res) => {
  try {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.json({ success: true, message: "Updated" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));