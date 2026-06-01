import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentList from '../components/StudentList';
import AddStudent from '../components/AddStudent';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-content">
          <h1>Student Management System</h1>
          <div className="user-info">
            <span className="username">{user?.username}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="dashboard-content">
        <section className="dashboard-header">
          <h2>Students</h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn btn-primary"
          >
            {showAddForm ? 'Cancel' : 'Add New Student'}
          </button>
        </section>

        {showAddForm && (
          <AddStudent
            onStudentAdded={() => {
              setShowAddForm(false);
              // Refresh student list
            }}
          />
        )}

        <StudentList students={students} setStudents={setStudents} />
      </main>
    </div>
  );
};

export default Dashboard;
