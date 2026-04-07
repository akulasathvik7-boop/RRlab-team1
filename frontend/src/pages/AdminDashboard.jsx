import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { GrievanceContext } from '../context/GrievanceContext';
import { Shield, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { Navigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const { grievances, updateGrievanceStatus } = useContext(GrievanceContext);

  // Protected Route logic - only allow admins
  if (!user || user.role !== 'Admin') {
    return <Navigate to="/dashboard" />;
  }

  const handleStatusChange = (id, newStatus) => {
    updateGrievanceStatus(id, newStatus);
  };

  const getStatusColor = (status) => {
    if (status === 'Resolved') return { color: 'var(--success)', bg: 'rgba(16, 185, 129, 0.1)' };
    if (status === 'In Progress') return { color: 'var(--accent-primary)', bg: 'rgba(139, 92, 246, 0.1)' };
    return { color: 'var(--warning)', bg: 'rgba(245, 158, 11, 0.1)' }; // Pending
  };

  const pendingCount = grievances.filter(g => g.status === 'Pending').length;
  const inProgressCount = grievances.filter(g => g.status === 'In Progress').length;
  const resolvedCount = grievances.filter(g => g.status === 'Resolved').length;

  return (
    <div style={{ paddingTop: '1rem' }} className="admin-container">
      <header style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Shield size={40} color="var(--accent-primary)" />
        <div>
          <h2 style={{ margin: 0 }}>Admin Dashboard</h2>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>Manage and resolve student grievances.</p>
        </div>
      </header>

      {/* Metrics Section */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <AlertTriangle size={32} color="var(--warning)" style={{ margin: '0 auto 0.5rem' }} />
          <h3>{pendingCount}</h3>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>Pending</p>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <Clock size={32} color="var(--accent-primary)" style={{ margin: '0 auto 0.5rem' }} />
          <h3>{inProgressCount}</h3>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>In Progress</p>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <CheckCircle size={32} color="var(--success)" style={{ margin: '0 auto 0.5rem' }} />
          <h3>{resolvedCount}</h3>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>Resolved</p>
        </div>
      </section>

      {/* All Grievances Table */}
      <section className="glass-panel" style={{ padding: '2rem', overflowX: 'auto' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>All Grievances</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Student</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Title</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Category</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Date</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Status</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {grievances.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No grievances found.
                </td>
              </tr>
            ) : (
              grievances.map(grievance => {
                const statusStyles = getStatusColor(grievance.status);

                return (
                  <tr key={grievance._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '1rem' }}>{grievance.userId?.name || 'Unknown'}</td>
                    <td style={{ padding: '1rem', maxWidth: '250px' }}>
                      <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {grievance.subject}
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>{grievance.category}</td>
                    <td style={{ padding: '1rem' }}>{new Date(grievance.createdAt).toLocaleDateString()}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ 
                        fontSize: '0.85rem', 
                        color: statusStyles.color, 
                        background: statusStyles.bg, 
                        padding: '0.2rem 0.6rem', 
                        borderRadius: '4px' 
                      }}>
                        {grievance.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <select 
                        className="form-control" 
                        value={grievance.status}
                        onChange={(e) => handleStatusChange(grievance._id, e.target.value)}
                        style={{ padding: '0.4rem', width: 'auto', minWidth: '120px' }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default AdminDashboard;
