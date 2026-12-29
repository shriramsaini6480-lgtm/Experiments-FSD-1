import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/students`;

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    department: "",
    email: ""
  });
  const [editId, setEditId] = useState(null);

  const fetchStudents = async () => {
    const response = await axios.get(API);
    setStudents(response.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(API, form);
    }

    setForm({ name: "", rollNo: "", department: "", email: "" });
    fetchStudents();
  };

  const handleEdit = (student) => {
    setEditId(student._id);
    setForm({
      name: student.name,
      rollNo: student.rollNo,
      department: student.department,
      email: student.email
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchStudents();
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} required />

        <input placeholder="Roll Number" type="number" value={form.rollNo}
          onChange={e => setForm({ ...form, rollNo: e.target.value })} required />

        <input placeholder="Department" value={form.department}
          onChange={e => setForm({ ...form, department: e.target.value })} required />

        <input placeholder="Email" type="email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} required />

        <button type="submit">{editId ? "Update Student" : "Add Student"}</button>
      </form>

      <h2>Student Records</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No.</th>
            <th>Department</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.rollNo}</td>
              <td>{student.department}</td>
              <td>{student.email}</td>
              <td>
                <button onClick={() => handleEdit(student)}>Edit</button>
                <button onClick={() => handleDelete(student._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;