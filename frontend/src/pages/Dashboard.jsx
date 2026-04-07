import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { GrievanceContext } from '../context/GrievanceContext';
import { FileText, Clock, PlusCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const { grievances, addGrievance } = useContext(GrievanceContext);
  
  const [formData, setFormData] = useState({ title: '', category: '', description: '' });
  const [showSubmitMsg, setShowSubmitMsg] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSumbitGrievance = async (e) => {
    e.preventDefault();
    
    await addGrievance(formData);

    setShowSubmitMsg(true);
    setTimeout(() => setShowSubmitMsg(false), 3000);
    setFormData({ title: '', category: '', description: '' }); // Reset form
  };

  const getStatusColor = (status) => {
    if (status === 'Resolved') return { color: 'var(--success)', bg: 'rgba(16, 185, 129, 0.1)' };
    if (status === 'In Progress') return { color: 'var(--accent-primary)', bg: 'rgba(139, 92, 246, 0.1)' };
    return { color: 'var(--warning)', bg: 'rgba(245, 158, 11, 0.1)' }; // Pending
  };

  return (
    <div style={{ paddingTop: '1rem' }} className="dashboard-container">
      <header style={{ marginBottom: '2rem' }}>
        <h2>Welcome to your Dashboard, {user?.name || 'Student'}!</h2>
        <p style={{ color: 'var(--text-muted)' }}>Manage your grievances and track their status here.</p>
      </header>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 2fr)', gap: '2rem', alignItems: 'start' }}>
        {/* Left Side - Easy Submission Form */}
        <section className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <PlusCircle size={24} color="var(--accent-primary)" />
            <h3 style={{ margin: 0 }}>Easy Submission</h3>
          </div>
          <form onSubmit={handleSumbitGrievance}>
            <div className="form-group">
              <label className="form-label" htmlFor="title">Grievance Title</label>
              <input 
                type="text" 
                id="title" 
                name="title"
                className="form-control" 
                placeholder="Brief summary" 
                value={formData.title}
                onChange={handleChange}
                required 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="category">Category</label>
              <select 
                id="category" 
                name="category"
                className="form-control" 
                value={formData.category}
                onChange={handleChange}
                required 
                style={{ appearance: 'none' }}
              >
                <option value="" disabled>Select a category</option>
                <option value="Academic">Academic</option>
                <option value="Hostel & Accommodation">Hostel & Accommodation</option>
                <option value="Infrastructure & Facilities">Infrastructure & Facilities</option>
                <option value="Administration">Administration</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">Detailed Description</label>
              <textarea 
                id="description" 
                name="description"
                className="form-control" 
                rows="4" 
                placeholder="Explain your issue clearly..." 
                value={formData.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Submit Grievance
            </button>
            
            {showSubmitMsg && (
              <div style={{ padding: '0.75rem', marginTop: '1rem', background: 'rgba(16, 185, 129, 0.2)', border: '1px solid var(--success)', borderRadius: '8px', color: '#10b981', textAlign: 'center' }}>
                Grievance submitted successfully!
              </div>
            )}
          </form>
        </section>

        {/* Right Side - Recent Grievances List */}
        <section className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Clock size={24} color="var(--accent-secondary)" />
            <h3 style={{ margin: 0 }}>Recent Submissions</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {grievances.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>
                You haven't submitted any grievances yet.
              </p>
            ) : (
              grievances.map(grievance => {
                const statusStyles = getStatusColor(grievance.status);
                
                return (
                  <div key={grievance._id} style={{ 
                    padding: '1rem', 
                    background: 'rgba(0,0,0,0.2)', 
                    borderRadius: '8px', 
                    borderLeft: `4px solid ${statusStyles.color}`
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <strong>{grievance.subject}</strong>
                      <span style={{ 
                        fontSize: '0.85rem', 
                        color: statusStyles.color, 
                        background: statusStyles.bg, 
                        padding: '0.2rem 0.6rem', 
                        borderRadius: '4px' 
                      }}>
                        {grievance.status}
                      </span>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{grievance.category}</p>
                    <span style={{ fontSize: '0.8rem', color: '#666' }}>
                      Submitted on {new Date(grievance.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                )
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
