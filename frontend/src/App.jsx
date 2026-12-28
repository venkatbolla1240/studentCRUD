import React, { useEffect, useState } from "react";

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "./services/studentService";

import "./App.css";

function App() {

    const [students, setStudents] = useState([]);

    const [student, setStudent] = useState({
        studentId: "",
        name: "",
        email: "",
        course: "",
        age: "",
        city: ""
    });

    const [editId, setEditId] = useState(null);

    const [message, setMessage] = useState("");

    // Load All Students
    const loadStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (error) {
            setMessage("Unable to load students");
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    // Handle Form Input
    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    // Clear Form
    const clearForm = () => {
        setStudent({
            studentId: "",
            name: "",
            email: "",
            course: "",
            age: "",
            city: ""
        });

        setEditId(null);
    };

    // Add or Update Student
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const studentData = {
                ...student,
                age: Number(student.age)
            };

            if (editId) {

                await updateStudent(editId, studentData);

                setMessage("Student Updated Successfully");

            } else {

                await addStudent(studentData);

                setMessage("Student Added Successfully");
            }

            clearForm();

            loadStudents();

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Operation Failed"
            );
        }
    };

    // Edit Student
    const handleEdit = (s) => {

        setStudent({
            studentId: s.studentId,
            name: s.name,
            email: s.email,
            course: s.course,
            age: s.age,
            city: s.city
        });

        setEditId(s._id);

        setMessage("");
    };

    // Delete Student
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete?")) {
            return;
        }

        try {

            await deleteStudent(id);

            setMessage("Student Deleted Successfully");

            loadStudents();

        } catch (error) {

            setMessage("Delete Failed");
        }
    };

    return (

        <div className="container">

            <h1>Student Management System</h1>

            <h2>
                {editId ? "Update Student" : "Add New Student"}
            </h2>

            {message && (
                <p className="message">{message}</p>
            )}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="studentId"
                    placeholder="Student ID"
                    value={student.studentId}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="name"
                    placeholder="Student Name"
                    value={student.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={student.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="course"
                    placeholder="Course"
                    value={student.course}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={student.age}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={student.city}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editId ? "Update Student" : "Add Student"}
                </button>

                <button
                    type="button"
                    className="clear"
                    onClick={clearForm}
                >
                    Clear
                </button>

            </form>

            <h2>Student Details</h2>

            <table>

                <thead>
                    <tr>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Age</th>
                        <th>City</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {students.length === 0 ? (

                        <tr>
                            <td colSpan="7">
                                No Students Found
                            </td>
                        </tr>

                    ) : (

                        students.map((s) => (

                            <tr key={s._id}>

                                <td>{s.studentId}</td>
                                <td>{s.name}</td>
                                <td>{s.email}</td>
                                <td>{s.course}</td>
                                <td>{s.age}</td>
                                <td>{s.city}</td>

                                <td>
                                    <button
                                        onClick={() => handleEdit(s)}
                                        className="edit"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(s._id)}
                                        className="delete"
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>
    );
}

export default App;
