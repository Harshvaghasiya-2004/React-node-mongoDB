const express = require("express");
const cors = require("cors");
const app = express();
const mongoose = require("mongoose");
app.use(express.json());
app.use(cors());

mongoose
  .connect("mongodb://127.0.0.1:27017/Employee")
  .then(() => console.log("Successfull mongodb connected"))
  .catch((err) => console.log(err));

const EmpSchema = new mongoose.Schema({
  FirstName: { type: String, required: true },
  LastName: { type: String, required: true },
  password: { type: String, required: true },
  Email: { type: String, required: true },
  Designation: { type: String, required: true },
  JoiningDate: { type: String, required: true },
  Role: { type: String, required: true },
});

const Emp = mongoose.model("Emp", EmpSchema);

app.get("/emps", async (req, res) => {
  const empdata = await Emp.find();
  res.json(empdata);
});

app.post("/add", async (req, res) => {
  const newEmp = new Emp(req.body);
  await newEmp.save();
  res.send("Employee Added");
});
app.put("/update/:id", async (req, res) => {
  try {
    const updatedEmp = await Emp.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedEmp);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.delete("/delete/:id", async (req, res) => {
  try {
    await Emp.findByIdAndDelete(req.params.id);
    res.send("Employee Deleted");
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(5000, () => console.log("Server start 5000"));
