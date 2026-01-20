import { useState } from 'react';
import './Classes.css';

function Classes({ classes, trainers, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    trainer_id: '',
    schedule: '',
    duration: 60,
    capacity: 20,
    enrolled: 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const classData = {
      ...formData,
      trainer_id: parseInt(formData.trainer_id),
      duration: parseInt(formData.duration),
      capacity: parseInt(formData.capacity),
      enrolled: parseInt(formData.enrolled),
    };
    
    if (editingClass) {
      onUpdate(editingClass.id, classData);
      setEditingClass(null);
    } else {
      onAdd(classData);
    }
    setFormData({
      name: '',
      trainer_id: '',
      schedule: '',
      duration: 60,
      capacity: 20,
      enrolled: 0,
    });
    setShowForm(false);
  };

  const handleEdit = (gymClass) => {
    setEditingClass(gymClass);
    setFormData(gymClass);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingClass(null);
    setFormData({
      name: '',
      trainer_id: '',
      schedule: '',
      duration: 60,
      capacity: 20,
      enrolled: 0,
    });
  };

  const getTrainerName = (trainerId) => {
    const trainer = trainers.find(t => t.id === trainerId);
    return trainer ? trainer.name : 'Unknown';
  };

  return (
    <div className="classes animate-fade-in">
      <div className="classes-header">
        <div>
          <h1>Classes</h1>
          <p className="text-muted">Manage gym classes and schedules</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Class'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-lg">
          <h3 className="mb-md">{editingClass ? 'Edit Class' : 'Add New Class'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Class Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Trainer</label>
                <select
                  className="form-select"
                  value={formData.trainer_id}
                  onChange={(e) => setFormData({ ...formData, trainer_id: e.target.value })}
                  required
                >
                  <option value="">Select Trainer</option>
                  {trainers.map((trainer) => (
                    <option key={trainer.id} value={trainer.id}>
                      {trainer.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Schedule</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Mon, Wed, Fri - 7:00 AM"
                  value={formData.schedule}
                  onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Duration (minutes)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  required
                  min="15"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Capacity</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  required
                  min="1"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Enrolled</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.enrolled}
                  onChange={(e) => setFormData({ ...formData, enrolled: e.target.value })}
                  required
                  min="0"
                />
              </div>
            </div>
            <div className="flex gap-sm mt-md">
              <button type="submit" className="btn btn-primary">
                {editingClass ? 'Update Class' : 'Add Class'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="classes-grid grid grid-3">
        {classes.map((gymClass) => (
          <div key={gymClass.id} className="class-card card">
            <div className="class-card-header">
              <div className="class-card-icon">🏋️</div>
              <h3>{gymClass.name}</h3>
            </div>
            <div className="class-card-body">
              <div className="class-detail">
                <span className="detail-label">Trainer:</span>
                <span className="detail-value">{getTrainerName(gymClass.trainer_id)}</span>
              </div>
              <div className="class-detail">
                <span className="detail-label">Schedule:</span>
                <span className="detail-value">{gymClass.schedule}</span>
              </div>
              <div className="class-detail">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">{gymClass.duration} min</span>
              </div>
              <div className="class-detail">
                <span className="detail-label">Capacity:</span>
                <div className="capacity-bar">
                  <div 
                    className="capacity-fill" 
                    style={{ width: `${(gymClass.enrolled / gymClass.capacity) * 100}%` }}
                  ></div>
                  <span className="capacity-text">
                    {gymClass.enrolled}/{gymClass.capacity}
                  </span>
                </div>
              </div>
            </div>
            <div className="class-card-footer">
              <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(gymClass)}>
                Edit
              </button>
              <button className="btn btn-sm btn-danger" onClick={() => onDelete(gymClass.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {classes.length === 0 && (
        <div className="card">
          <div className="empty-state">
            <p className="text-muted">No classes available</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Classes;
