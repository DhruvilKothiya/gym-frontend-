import './Dashboard.css';

function Dashboard({ stats, members, classes }) {
  const recentMembers = members.slice(-5).reverse();
  const upcomingClasses = classes.slice(0, 4);

  return (
    <div className="dashboard animate-fade-in">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="text-muted">Welcome to your gym management system</p>
      </div>

      <div className="stats-grid grid grid-4">
        <div className="stat-card card-glass">
          <div className="stat-icon" style={{ background: 'var(--gradient-primary)' }}>
            👥
          </div>
          <div className="stat-content">
            <h3>{stats.total_members || 0}</h3>
            <p>Total Members</p>
          </div>
        </div>

        <div className="stat-card card-glass">
          <div className="stat-icon" style={{ background: 'var(--gradient-success)' }}>
            ✅
          </div>
          <div className="stat-content">
            <h3>{stats.active_members || 0}</h3>
            <p>Active Members</p>
          </div>
        </div>

        <div className="stat-card card-glass">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
            🏋️
          </div>
          <div className="stat-content">
            <h3>{stats.total_classes || 0}</h3>
            <p>Total Classes</p>
          </div>
        </div>

        <div className="stat-card card-glass">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)' }}>
            🎯
          </div>
          <div className="stat-content">
            <h3>{stats.total_trainers || 0}</h3>
            <p>Trainers</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content grid grid-2">
        <div className="card">
          <h3 className="mb-md">Recent Members</h3>
          <div className="member-list">
            {recentMembers.length > 0 ? (
              recentMembers.map((member) => (
                <div key={member.id} className="member-item">
                  <div className="member-avatar">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="member-info">
                    <h4>{member.name}</h4>
                    <p className="text-muted">{member.email}</p>
                  </div>
                  <span className={`badge badge-${member.status === 'Active' ? 'success' : 'warning'}`}>
                    {member.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-muted">No members yet</p>
            )}
          </div>
        </div>

        <div className="card">
          <h3 className="mb-md">Upcoming Classes</h3>
          <div className="class-list">
            {upcomingClasses.length > 0 ? (
              upcomingClasses.map((gymClass) => (
                <div key={gymClass.id} className="class-item">
                  <div className="class-icon">🏋️</div>
                  <div className="class-info">
                    <h4>{gymClass.name}</h4>
                    <p className="text-muted">{gymClass.schedule}</p>
                  </div>
                  <div className="class-capacity">
                    <span className="badge badge-primary">
                      {gymClass.enrolled}/{gymClass.capacity}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted">No classes scheduled</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
