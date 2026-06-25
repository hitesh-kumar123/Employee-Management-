import { useEffect, useState } from "react";

export function EmployeeForm({ onSubmit, editEmployee }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    jobTitle: "",
    jobDescription: "",
    jobRole: "",
  });

  useEffect(() => {
    if (editEmployee) {
      setFormData(editEmployee);
    }
  }, [editEmployee]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);

    if (!editEmployee) {
      setFormData({
        firstName: "",
        lastName: "",
        jobTitle: "",
        jobDescription: "",
        jobRole: "",
      });
    }
  };

  const fields = [
    { name: "firstName", placeholder: "First Name" },
    { name: "lastName", placeholder: "Last Name" },
    { name: "jobTitle", placeholder: "Job Title" },
    { name: "jobDescription", placeholder: "Job Description" },
    { name: "jobRole", placeholder: "Job Role" },
  ];


  return (
    <form onSubmit={handleSubmit}>
      {fields.map((field) => (
        <input
          key={field.name}
          type="text"
          name={field.name}
          placeholder={field.placeholder}
          value={formData[field.name]}
          onChange={handleChange}
          required
        />
      ))}

      
      {/* <input
        type="text"
        name="firstName"
        placeholder="first name"
        value={formData.firstName}
        onChange={handleChange}
        required
      /> */}

      <button type="submit">
        {editEmployee ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
}
