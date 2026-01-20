import { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Members from './components/Members';
import Classes from './components/Classes';
import Trainers from './components/Trainers';
import Attendance from './components/Attendance';

const API_BASE_URL = 'http://localhost:8000/api';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [members, setMembers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [stats, setStats] = useState({});

  // Fetch all data
  useEffect(() => {
    fetchMembers();
    fetchClasses();
    fetchTrainers();
    fetchAttendance();
    fetchStats();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/members`);
      const data = await response.json();
      setMembers(data);
    } catch (error) {
      console.error('Error fetching members:', error);
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/classes`);
      const data = await response.json();
      setClasses(data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  const fetchTrainers = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/trainers`);
      const data = await response.json();
      setTrainers(data);
    } catch (error) {
      console.error('Error fetching trainers:', error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/attendance`);
      const data = await response.json();
      setAttendance(data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/stats`);
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // CRUD operations for members
  const addMember = async (member) => {
    try {
      const response = await fetch(`${API_BASE_URL}/members`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(member),
      });
      const data = await response.json();
      setMembers([...members, data]);
      fetchStats();
    } catch (error) {
      console.error('Error adding member:', error);
    }
  };

  const updateMember = async (id, member) => {
    try {
      const response = await fetch(`${API_BASE_URL}/members/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(member),
      });
      const data = await response.json();
      setMembers(members.map(m => m.id === id ? data : m));
      fetchStats();
    } catch (error) {
      console.error('Error updating member:', error);
    }
  };

  const deleteMember = async (id) => {
    try {
      await fetch(`${API_BASE_URL}/members/${id}`, { method: 'DELETE' });
      setMembers(members.filter(m => m.id !== id));
      fetchStats();
    } catch (error) {
      console.error('Error deleting member:', error);
    }
  };

  // CRUD operations for classes
  const addClass = async (gymClass) => {
    try {
      const response = await fetch(`${API_BASE_URL}/classes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gymClass),
      });
      const data = await response.json();
      setClasses([...classes, data]);
      fetchStats();
    } catch (error) {
      console.error('Error adding class:', error);
    }
  };

  const updateClass = async (id, gymClass) => {
    try {
      const response = await fetch(`${API_BASE_URL}/classes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gymClass),
      });
      const data = await response.json();
      setClasses(classes.map(c => c.id === id ? data : c));
      fetchStats();
    } catch (error) {
      console.error('Error updating class:', error);
    }
  };

  const deleteClass = async (id) => {
    try {
      await fetch(`${API_BASE_URL}/classes/${id}`, { method: 'DELETE' });
      setClasses(classes.filter(c => c.id !== id));
      fetchStats();
    } catch (error) {
      console.error('Error deleting class:', error);
    }
  };

  // CRUD operations for trainers
  const addTrainer = async (trainer) => {
    try {
      const response = await fetch(`${API_BASE_URL}/trainers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trainer),
      });
      const data = await response.json();
      setTrainers([...trainers, data]);
      fetchStats();
    } catch (error) {
      console.error('Error adding trainer:', error);
    }
  };

  const updateTrainer = async (id, trainer) => {
    try {
      const response = await fetch(`${API_BASE_URL}/trainers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trainer),
      });
      const data = await response.json();
      setTrainers(trainers.map(t => t.id === id ? data : t));
      fetchStats();
    } catch (error) {
      console.error('Error updating trainer:', error);
    }
  };

  const deleteTrainer = async (id) => {
    try {
      await fetch(`${API_BASE_URL}/trainers/${id}`, { method: 'DELETE' });
      setTrainers(trainers.filter(t => t.id !== id));
      fetchStats();
    } catch (error) {
      console.error('Error deleting trainer:', error);
    }
  };

  // CRUD operations for attendance
  const addAttendance = async (attendanceRecord) => {
    try {
      const response = await fetch(`${API_BASE_URL}/attendance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attendanceRecord),
      });
      const data = await response.json();
      setAttendance([...attendance, data]);
      fetchStats();
    } catch (error) {
      console.error('Error adding attendance:', error);
    }
  };

  const updateAttendance = async (id, attendanceRecord) => {
    try {
      const response = await fetch(`${API_BASE_URL}/attendance/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attendanceRecord),
      });
      const data = await response.json();
      setAttendance(attendance.map(a => a.id === id ? data : a));
      fetchStats();
    } catch (error) {
      console.error('Error updating attendance:', error);
    }
  };

  const deleteAttendance = async (id) => {
    try {
      await fetch(`${API_BASE_URL}/attendance/${id}`, { method: 'DELETE' });
      setAttendance(attendance.filter(a => a.id !== id));
      fetchStats();
    } catch (error) {
      console.error('Error deleting attendance:', error);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} members={members} classes={classes} />;
      case 'members':
        return (
          <Members
            members={members}
            onAdd={addMember}
            onUpdate={updateMember}
            onDelete={deleteMember}
          />
        );
      case 'classes':
        return (
          <Classes
            classes={classes}
            trainers={trainers}
            onAdd={addClass}
            onUpdate={updateClass}
            onDelete={deleteClass}
          />
        );
      case 'trainers':
        return (
          <Trainers
            trainers={trainers}
            onAdd={addTrainer}
            onUpdate={updateTrainer}
            onDelete={deleteTrainer}
          />
        );
      case 'attendance':
        return (
          <Attendance
            attendance={attendance}
            members={members}
            classes={classes}
            onAdd={addAttendance}
            onUpdate={updateAttendance}
            onDelete={deleteAttendance}
          />
        );
      default:
        return <Dashboard stats={stats} members={members} classes={classes} />;
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <div className="navbar-brand">
              <h2>💪 Gym Management</h2>
            </div>
            <div className="navbar-menu">
              <button
                className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
              >
                Dashboard
              </button>
              <button
                className={`nav-link ${activeTab === 'members' ? 'active' : ''}`}
                onClick={() => setActiveTab('members')}
              >
                Members
              </button>
              <button
                className={`nav-link ${activeTab === 'classes' ? 'active' : ''}`}
                onClick={() => setActiveTab('classes')}
              >
                Classes
              </button>
              <button
                className={`nav-link ${activeTab === 'trainers' ? 'active' : ''}`}
                onClick={() => setActiveTab('trainers')}
              >
                Trainers
              </button>
              <button
                className={`nav-link ${activeTab === 'attendance' ? 'active' : ''}`}
                onClick={() => setActiveTab('attendance')}
              >
                Attendance
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="main-content">
        <div className="container">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
