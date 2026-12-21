import { useState } from "react";
import axios from "axios";

const emptyForm = {
  studentName: "",
  studentAge: "",
  studentEmail: "",
  studentDepartment: "",
};

function Register() {
  const [student, setStudent] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  // ella input-kum ore handleChange, name paathu andha field mattum update aagum
  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/student/register", {
        ...student,
        studentAge: Number(student.studentAge),
      });

      setIsError(false);
      setMessage(response.data);
      setStudent(emptyForm); // form-a clear pannu
    } catch (error) {
      setIsError(true);
      if (error.response) {
        setMessage(error.response.data);
      } else {
        setMessage("Cannot connect to server");
      }
    }
  };

  return (
    <div className="container">
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="studentName"
          placeholder="Name"
          value={student.studentName}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="studentAge"
          placeholder="Age"
          value={student.studentAge}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="studentEmail"
          placeholder="Email"
          value={student.studentEmail}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="studentDepartment"
          placeholder="Department"
          value={student.studentDepartment}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>
      {message && <p className={isError ? "error" : "success"}>{message}</p>}
    </div>
  );
}

export default Register;
