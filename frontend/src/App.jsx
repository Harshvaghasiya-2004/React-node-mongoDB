import React, { useState, useEffect } from "react";
import EmployeeForm from "./component/EmployeeForm.jsx";
import EmployeeList from "./component/EmployeeList.jsx";
import "./App.css";   // 👈 add this CSS file

function App() {
  const [emps, setEmps] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchEmp = () => {
    fetch("http://localhost:5000/emps")
      .then((res) => res.json())
      .then((data) => setEmps(data));
  };

  useEffect(() => {
    fetchEmp();
  }, []);

  const addEmployee = async (emp1) => {
    if (editing) {
      await fetch(`http://localhost:5000/update/${editing._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(emp1),
      });
      setEditing(null);
    } else {
      await fetch("http://localhost:5000/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(emp1),
      });
    }
    fetchEmp();
  };

  const deleteEmployee = async (id) => {
    await fetch(`http://localhost:5000/delete/${id}`, { method: "DELETE" });
    fetchEmp();
  };

  const editEmployee = (emp) => {
    setEditing(emp);
  };

  return (
    <div className="container">
      <h1 className="title">Employee Details</h1>
      <EmployeeForm onAdd={addEmployee} editing={editing} />
      <EmployeeList Employees={emps} onDelete={deleteEmployee} onEdit={editEmployee} />
    </div>
  );
}

export default App;
