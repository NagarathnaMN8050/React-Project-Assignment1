import React from "react";

function StudentTable({ students, setEditStudent, deleteStudent }) {

  return (

    <table>

      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>

        {students.length === 0 ? (
          <tr>
            <td colSpan="4">No Students Found</td>
          </tr>
        ) : (
          students.map((student) => (
            <tr key={student.id}>

              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>

              <td>

                <button onClick={() => setEditStudent(student)}>
                  Edit
                </button>

                <button onClick={() => deleteStudent(student.id)}>
                  Delete
                </button>

              </td>

            </tr>
          ))
        )}

      </tbody>

    </table>

  );
}

export default StudentTable;