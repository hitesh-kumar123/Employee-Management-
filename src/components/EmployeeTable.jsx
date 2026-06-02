import { useState } from "react";

export function EmployeeTable({
  employees,
  onEdit,
  onDelete,
  editingId,
  setEmployees,
  setEditingId,
}) {
  const [editData, setEditData] = useState({});

  const handleEditClick = (employee) => {
    onEdit(employee);
    setEditData(employee);
  };

  const handleInputChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setEmployees(
      employees.map((emp) => (emp.id === editData.id ? editData : emp)),
    );

    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  return (
    <div className="table-container">
      <table
        border="1"
        cellPadding="10"
        style={{ marginTop: "20px", width: "100%" }}
      >
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Job Title</th>
            <th>Job Description</th>
            <th>Job Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.map((employee) => (
              <tr key={employee.id}>
                <td data-label="First Name">
                  {editingId === employee.id ? (
                    <input
                      name="firstName"
                      value={editData.firstName || ""}
                      onChange={handleInputChange}
                    />
                  ) : (
                    employee.firstName
                  )}
                </td>

                <td data-label="Last Name">
                  {editingId === employee.id ? (
                    <input
                      name="lastName"
                      value={editData.lastName || ""}
                      onChange={handleInputChange}
                    />
                  ) : (
                    employee.lastName
                  )}
                </td>

                <td data-label="Job Title">
                  {editingId === employee.id ? (
                    <input
                      name="jobTitle"
                      value={editData.jobTitle || ""}
                      onChange={handleInputChange}
                    />
                  ) : (
                    employee.jobTitle
                  )}
                </td>

                <td data-label="Job Description">
                  {editingId === employee.id ? (
                    <input
                      name="jobDescription"
                      value={editData.jobDescription || ""}
                      onChange={handleInputChange}
                    />
                  ) : (
                    employee.jobDescription
                  )}
                </td>

                <td data-label="Job Role">
                  {editingId === employee.id ? (
                    <input
                      name="jobRole"
                      value={editData.jobRole || ""}
                      onChange={handleInputChange}
                    />
                  ) : (
                    employee.jobRole
                  )}
                </td>

                <td data-label="Actions">
                  {editingId === employee.id ? (
                    <>
                      <button onClick={handleSave}>Save</button>

                      <button
                        onClick={handleCancel}
                        style={{ marginLeft: "10px" }}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleEditClick(employee)}>
                        Edit
                      </button>

                      <button
                        onClick={() => onDelete(employee.id)}
                        style={{ marginLeft: "10px" }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="empty-state">
                No Employees Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
