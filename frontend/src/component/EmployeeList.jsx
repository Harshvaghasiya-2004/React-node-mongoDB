import React from "react";
import "./EmployeeList.css";

function EmployeeList({ Employees, onDelete, onEdit }) {
  return (
    <div className="table-wrap">
      <table className="emp-table">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Designation</th>
            <th>Joining Date</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Employees.map((emp) => (
            <tr key={emp._id}>
              <td data-label="First Name">{emp.FirstName}</td>
              <td data-label="Last Name">{emp.LastName}</td>
              <td data-label="Email">{emp.Email}</td>
              <td data-label="Designation">{emp.Designation}</td>
              <td data-label="Joining Date">{emp.JoiningDate}</td>
              <td data-label="Role">{emp.Role}</td>
              <td data-label="Actions">
                <button className="btn" onClick={() => onEdit(emp)}>
                  Edit
                </button>
                <button
                  className="btn"
                  onClick={() => {
                    if (window.confirm("Are you sure you want to delete this employee?")) {
                      onDelete(emp._id);
                      alert("Employee deleted successfully!");
                    }
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
