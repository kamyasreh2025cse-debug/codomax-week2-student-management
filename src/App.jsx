
import { useState } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [name, setName] = useState('')
  const [rollNo, setRollNo] = useState('')
  const [department, setDepartment] = useState('')
  const [email, setEmail] = useState('')
  const [search, setSearch] = useState('')
  const [editId, setEditId] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()

    if (!name || !rollNo || !department || !email) {
      alert('Please fill all fields')
      return
    }

    const student = {
      id: editId || Date.now(),
      name,
      rollNo,
      department,
      email
    }

    if (editId) {
      setStudents(students.map(s => s.id === editId ? student : s))
      setEditId(null)
    } else {
      setStudents([...students, student])
    }

    setName('')
    setRollNo('')
    setDepartment('')
    setEmail('')
  }

  function handleEdit(student) {
    setName(student.name)
    setRollNo(student.rollNo)
    setDepartment(student.department)
    setEmail(student.email)
    setEditId(student.id)
  }

  function handleDelete(id) {
    setStudents(students.filter(s => s.id !== id))
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">
      <h1>Student Management System</h1>
      <p className="subtitle">Register and manage student details</p>

      <div className="form-box">
        <h2>{editId ? 'Edit Student' : 'Student Registration'}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Roll Number"
            value={rollNo}
            onChange={e => setRollNo(e.target.value)}
            required
          />

          <select
            value={department}
            onChange={e => setDepartment(e.target.value)}
            required
          >
            <option value="">Select Department</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="EEE">EEE</option>
            <option value="IT">IT</option>
            <option value="MECH">MECH</option>
          </select>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <button type="submit">
            {editId ? 'Update Student' : 'Register Student'}
          </button>
        </form>
      </div>

      <div className="student-box">
        <h2>Student Details</h2>

        <input
          type="text"
          placeholder="Search by name or roll number"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll Number</th>
                <th>Department</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.rollNo}</td>
                  <td>{student.department}</td>
                  <td>{student.email}</td>
                  <td>
                    <button onClick={() => handleEdit(student)}>
                      Edit
                    </button>
                    <button onClick={() => handleDelete(student.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredStudents.length === 0 && (
          <p className="empty">No students found</p>
        )}
      </div>
    </div>
  )
}

export default App
