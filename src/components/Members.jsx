import { useState } from 'react';
import './Members.css';

function Members({ members, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    membership_type: 'Basic',
    join_date: new Date().toISOString().split('T')[0],
    status: 'Active',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingMember) {
      onUpdate(editingMember.id, formData);
      setEditingMember(null);
    } else {
      onAdd(formData);
    }
    setFormData({
      name: '',
      email: '',
      phone: '',
      membership_type: 'Basic',
      join_date: new Date().toISOString().split('T')[0],
      status: 'Active',
    });
    setShowForm(false);
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    setFormData(member);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMember(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      membership_type: 'Basic',
      join_date: new Date().toISOString().split('T')[0],
      status: 'Active',
    });
  };

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="members animate-fade-in">
      <div className="members-header">
        <div>
          <h1>Members</h1>
          <p className="text-muted">Manage your gym members</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Member'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-lg">
          <h3 className="mb-md">{editingMember ? 'Edit Member' : 'Add New Member'}</h3>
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
                <label className="form-label">Membership Type</label>
                <select
                  className="form-select"
                  value={formData.membership_type}
                  onChange={(e) => setFormData({ ...formData, membership_type: e.target.value })}
                >
                  <option value="Basic">Basic</option>
                  <option value="Standard">Standard</option>
                  <option value="Premium">Premium</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Join Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.join_date}
                  onChange={(e) => setFormData({ ...formData, join_date: e.target.value })}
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
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
            </div>
            <div className="flex gap-sm mt-md">
              <button type="submit" className="btn btn-primary">
                {editingMember ? 'Update Member' : 'Add Member'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div className="members-toolbar">
          <input
            type="text"
            className="form-input"
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Membership</th>
                <th>Join Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id}>
                  <td>
                    <div className="flex items-center gap-sm">
                      <div className="member-avatar-sm">
                        {member.name.charAt(0).toUpperCase()}
                      </div>
                      <strong>{member.name}</strong>
                    </div>
                  </td>
                  <td>{member.email}</td>
                  <td>{member.phone}</td>
                  <td>
                    <span className="badge badge-primary">{member.membership_type}</span>
                  </td>
                  <td>{member.join_date}</td>
                  <td>
                    <span className={`badge badge-${member.status === 'Active' ? 'success' : 'warning'}`}>
                      {member.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-sm">
                      <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(member)}>
                        Edit
                      </button>
                      <button className="btn btn-sm btn-danger" onClick={() => onDelete(member.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredMembers.length === 0 && (
            <div className="empty-state">
              <p className="text-muted">No members found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Members;
