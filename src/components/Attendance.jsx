import { useState } from 'react';
import './Attendance.css';

function Attendance({ attendance, members, classes, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editingAttendance, setEditingAttendance] = useState(null);
  const [formData, setFormData] = useState({
    member_id: '',
    class_id: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const attendanceData = {
      ...formData,
      member_id: parseInt(formData.member_id),
      class_id: parseInt(formData.class_id),
    };
    
    if (editingAttendance) {
      onUpdate(editingAttendance.id, attendanceData);
      setEditingAttendance(null);
    } else {
      onAdd(attendanceData);
    }
    setFormData({
      member_id: '',
      class_id: '',
      date: new Date().toISOString().split('T')[0],
      status: 'Present',
    });
    setShowForm(false);
  };

  const handleEdit = (record) => {
    setEditingAttendance(record);
    setFormData(record);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingAttendance(null);
    setFormData({
      member_id: '',
      class_id: '',
      date: new Date().toISOString().split('T')[0],
      status: 'Present',
    });
  };

  const getMemberName = (memberId) => {
    const member = members.find(m => m.id === memberId);
    return member ? member.name : 'Unknown';
  };

  const getClassName = (classId) => {
    const gymClass = classes.find(c => c.id === classId);
    return gymClass ? gymClass.name : 'Unknown';
  };

  return (
    <div className="attendance animate-fade-in">
      <div className="attendance-header">
        <div>
          <h1>Attendance</h1>
          <p className="text-muted">Track member attendance and check-ins</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Record Attendance'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-lg">
          <h3 className="mb-md">{editingAttendance ? 'Edit Attendance' : 'Record New Attendance'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Member</label>
                <select
                  className="form-select"
                  value={formData.member_id}
                  onChange={(e) => setFormData({ ...formData, member_id: e.target.value })}
                  required
                >
                  <option value="">Select Member</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Class</label>
                <select
                  className="form-select"
                  value={formData.class_id}
                  onChange={(e) => setFormData({ ...formData, class_id: e.target.value })}
                  required
                >
                  <option value="">Select Class</option>
                  {classes.map((gymClass) => (
                    <option key={gymClass.id} value={gymClass.id}>
                      {gymClass.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </select>
              </div>
            </div>
            <div className="flex gap-sm mt-md">
              <button type="submit" className="btn btn-primary">
                {editingAttendance ? 'Update Record' : 'Record Attendance'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Class</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((record) => (
                <tr key={record.id}>
                  <td>
                    <div className="flex items-center gap-sm">
                      <div className="attendance-avatar">
                        {getMemberName(record.member_id).charAt(0).toUpperCase()}
                      </div>
                      <strong>{getMemberName(record.member_id)}</strong>
                    </div>
                  </td>
                  <td>{getClassName(record.class_id)}</td>
                  <td>{record.date}</td>
                  <td>
                    <span className={`badge badge-${
                      record.status === 'Present' ? 'success' : 
                      record.status === 'Late' ? 'warning' : 'danger'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-sm">
                      <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(record)}>
                        Edit
                      </button>
                      <button className="btn btn-sm btn-danger" onClick={() => onDelete(record.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {attendance.length === 0 && (
            <div className="empty-state">
              <p className="text-muted">No attendance records</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Attendance;
