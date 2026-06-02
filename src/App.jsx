import { useState } from "react";
import { EmployeeForm } from "./components/EmployeeForm";
import { EmployeeTable } from "./components/EmployeeTable";
import "./App.css";

export function App() {
  const [employees, setEmployees] = useState([]);
  const [editEmployee, setEditEmployee] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const addorUpdateEmployee = (employee) => {
    if (editEmployee) {
      setEmployees(
        employees.map((emp) => (emp.id === employee.id ? employee : emp)),
      );
      setEditEmployee(null);
    } else {
      setEmployees([...employees, { ...employee, id: Date.now() }]);
    }
  };

  // Edit Employee
  const handleEdit = (employee) => {
    // setEditEmployee(employee);
    setEditingId(employee.id);
  };

  // Delete Employee
  const handleDelete = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  // In the return statement, we are rendering the EmployeeForm and EmployeeTable components. The EmployeeForm component is responsible for adding and editing employee information, while the EmployeeTable component will display the list of employees. We will pass the addorUpdateEmployee function as a prop to the EmployeeForm component to handle form submissions, and we will also pass the employees array, handleEdit function, and handleDelete function as props to the EmployeeTable component to manage the display and actions for each employee in the table.
  return (
    <div>
      <h1>Employee Management</h1>
      <EmployeeForm
        onSubmit={addorUpdateEmployee}
        editEmployee={editEmployee}
      />
      <EmployeeTable
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
        editingId={editingId}
        setEmployees={setEmployees}
        setEditingId={setEditingId}
      />
    </div>
  );
}
