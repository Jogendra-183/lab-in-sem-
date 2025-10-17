import React, { useState } from "react";
import "./StudentForm.css"; // Import the CSS file

function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    studentClass: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Student Data Submitted:", formData);
    alert(
      `Student Name: ${formData.name}\nAge: ${formData.age}\nClass: ${formData.studentClass}`
    );
  };

  return (
    <div className="student-form-container">
      <form onSubmit={handleSubmit} className="student-form">
        <h2>Student Form</h2>

        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Age:</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
        />

        <label>Class:</label>
        <input
          type="text"
          name="studentClass"
          value={formData.studentClass}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>ru
      </form>
    </div>
  );
}

export default StudentForm;
