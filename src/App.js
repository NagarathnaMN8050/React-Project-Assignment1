import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import * as XLSX from "xlsx";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  const addStudent = (student) => {
    const newStudent = {
      id: Date.now(),
      ...student
    };
    setStudents([...students, newStudent]);
  };

  const updateStudent = (student) => {
    const updatedList = students.map((s) =>
      s.id === student.id ? student : s
    );

    setStudents(updatedList);
    setEditStudent(null);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const downloadExcel = () => {
    const sheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, "Students");
    XLSX.writeFile(workbook, "students.xlsx");
  };

  if (loading) return <h2>Loading students...</h2>;

  return (
    <div className="container">

      <h1>Students Table</h1>

      <StudentForm
        addStudent={addStudent}
        editStudent={editStudent}
        updateStudent={updateStudent}
      />

      <button onClick={downloadExcel}>
        Download Excel
      </button>

      <StudentTable
        students={students}
        setEditStudent={setEditStudent}
        deleteStudent={deleteStudent}
      />

    </div>
  );
}

export default App;