import React, { useState, useEffect } from 'react';
import { studentService } from '../services/api';
import EditStudent from './EditStudent';
import '../styles/StudentList.css';

const StudentList = ({ students, setStudents }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentService.getAllStudents();
      setStudents(response.data.students);
    } catch (err) {
      setError('Failed to fetch students');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentService.deleteStudent(id);
        setStudents(students.filter((s) => s._id !== id));
        alert('Student deleted successfully');
      } catch (err) {
        alert('Failed to delete student');
      }
    }
  };

  const handleEditComplete = () => {
    setEditingId(null);
    fetchStudents();
  };

  if (loading) return <div className="loading">Loading students...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="student-list-container">
      {editingId ? (
        <EditStudent studentId={editingId} onComplete={handleEditComplete} />
      ) : (
        <>
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Enrollment #</th>
                <th>Department</th>
                <th>Semester</th>
                <th>GPA</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((student) => (
                  <tr key={student._id}>
                    <td>
                      {student.firstName} {student.lastName}
                    </td>
                    <td>{student.email}</td>
                    <td>{student.enrollmentNumber}</td>
                    <td>{student.department}</td>
                    <td>{student.semester}</td>
                    <td>{student.gpa}</td>
                    <td>
                      <span className={`status ${student.status}`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button
                        onClick={() => setEditingId(student._id)}
                        className="btn-edit"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(student._id)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="no-data">
                    No students found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default StudentList;
