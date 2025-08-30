import React, { useState, useEffect } from "react";

function EmployeeForm({ onAdd, editing }) {
  const [emp, setEmp] = useState({
    FirstName: "",
    LastName: "",
    password: "",
    Email: "",
    Designation: "",
    JoiningDate: "",
    Role: ""
  });

  useEffect(() => {
    if (editing) setEmp(editing);
  }, [editing]);

  const handleChange = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    // ✅ Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emp.Email)) {
      alert("Please enter a valid email address!");
      return false;
    }

    // ✅ Password validation (min 6 chars)
    if (emp.password.length < 6) {
      alert("Password must be at least 6 characters long!");
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    onAdd(emp);
    clearForm();
  };

  const clearForm = () => {
    setEmp({
      FirstName: "",
      LastName: "",
      password: "",
      Email: "",
      Designation: "",
      JoiningDate: "",
      Role: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input type="text" name="FirstName" placeholder="First Name" style={{ padding: 5 }}
        value={emp.FirstName} onChange={handleChange} required /><br /><br />

      <input type="text" name="LastName" placeholder="Last Name" style={{ padding: 5 }}
        value={emp.LastName} onChange={handleChange} required /><br /><br />

      <input type="password" name="password" placeholder="Password" style={{ padding: 5 }}
        value={emp.password} onChange={handleChange} required /><br /><br />

      <input type="email" name="Email" placeholder="Email" style={{ padding: 5 }}
        value={emp.Email} onChange={handleChange} required /><br /><br />

      <input type="text" name="Designation" placeholder="Designation" style={{ padding: 5 }}
        value={emp.Designation} onChange={handleChange} required /><br /><br />

      Joining Date : <input type="date" name="JoiningDate" style={{ padding: 5 }}
        value={emp.JoiningDate} onChange={handleChange} required /><br /><br />

      <input type="text" name="Role" placeholder="Role" style={{ padding: 5 }}
        value={emp.Role} onChange={handleChange} required /><br /><br />

      <button type="submit" style={{ borderColor: "black", marginRight: "10px" }}>
        {editing ? "Update" : "Save"}
      </button>
      <button type="button" style={{ borderColor: "black" }} onClick={clearForm}>
        Clear
      </button>
    </form>
  );
}

export default EmployeeForm;
