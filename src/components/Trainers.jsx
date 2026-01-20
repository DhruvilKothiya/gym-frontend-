import { useState } from 'react';
import './Trainers.css';

function Trainers({ trainers, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    experience_years: 0,
    rating: 5.0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trainerData = {
      ...formData,
      experience_years: parseInt(formData.experience_years),
      rating: parseFloat(formData.rating),
    };
    
    if (editingTrainer) {
      onUpdate(editingTrainer.id, trainerData);
      setEditingTrainer(null);
    } else {
      onAdd(trainerData);
    }
    setFormData({
      name: '',
      email: '',
      phone: '',
      specialization: '',
      experience_years: 0,
      rating: 5.0,
    });
    setShowForm(false);
  };

  const handleEdit = (trainer) => {
    setEditingTrainer(trainer);
    setFormData(trainer);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingTrainer(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      specialization: '',
      experience_years: 0,
      rating: 5.0,
    });
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? 'star filled' : 'star'}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="trainers animate-fade-in">
      <div className="trainers-header">
        <div>
          <h1>Trainers</h1>
          <p className="text-muted">Manage gym trainers and instructors</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Trainer'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-lg">
          <h3 className="mb-md">{editingTrainer ? 'Edit Trainer' : 'Add New Trainer'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-input"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Specialization</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Yoga & Flexibility"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Experience (years)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.experience_years}
                  onChange={(e) => setFormData({ ...formData, experience_years: e.target.value })}
                  required
                  min="0"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Rating (1-5)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                  required
                  min="1"
                  max="5"
                  step="0.1"
                />
              </div>
            </div>
            <div className="flex gap-sm mt-md">
              <button type="submit" className="btn btn-primary">
                {editingTrainer ? 'Update Trainer' : 'Add Trainer'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="trainers-grid grid grid-3">
        {trainers.map((trainer) => (
          <div key={trainer.id} className="trainer-card card">
            <div className="trainer-avatar-lg">
              {trainer.name.charAt(0).toUpperCase()}
            </div>
            <h3 className="trainer-name">{trainer.name}</h3>
            <p className="trainer-specialization">{trainer.specialization}</p>
            <div className="trainer-rating">
              {renderStars(Math.round(trainer.rating))}
              <span className="rating-value">{trainer.rating.toFixed(1)}</span>
            </div>
            <div className="trainer-details">
              <div className="trainer-detail-item">
                <span className="detail-icon">📧</span>
                <span className="detail-text">{trainer.email}</span>
              </div>
              <div className="trainer-detail-item">
                <span className="detail-icon">📱</span>
                <span className="detail-text">{trainer.phone}</span>
              </div>
              <div className="trainer-detail-item">
                <span className="detail-icon">🎯</span>
                <span className="detail-text">{trainer.experience_years} years exp.</span>
              </div>
            </div>
            <div className="trainer-actions">
              <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(trainer)}>
                Edit
              </button>
              <button className="btn btn-sm btn-danger" onClick={() => onDelete(trainer.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {trainers.length === 0 && (
        <div className="card">
          <div className="empty-state">
            <p className="text-muted">No trainers available</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Trainers;
