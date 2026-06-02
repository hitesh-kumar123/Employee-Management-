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

  //  In return statement, we are rendering a form with input fields for first name, last name, job title, job description, and job role. Each input field is controlled by the formData state, and the handleChange function updates the state whenever the user types in the input fields. When the form is submitted, the handleSubmit function is called, which prevents the default form submission behavior and calls the onSubmit function passed as a prop with the current formData. If we are not editing an existing employee (i.e., if editEmployee is null), we reset the formData to its initial state after submission.
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="firstName"
        placeholder="first name"
        value={formData.firstName}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="lastName"
        placeholder="last name"
        value={formData.lastName}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="jobTitle"
        placeholder="job title"
        value={formData.jobTitle}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="jobDescription"
        placeholder="job description"
        value={formData.jobDescription}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="jobRole"
        placeholder="job role"
        value={formData.jobRole}
        onChange={handleChange}
        required
      />
      <button type="submit">
        {editEmployee ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
}
