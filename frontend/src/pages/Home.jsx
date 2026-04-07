import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Clock, CheckCircle } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-page" style={{ paddingTop: '3rem' }}>
      <header className="hero-section text-center" style={{ marginBottom: '5rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>
          Digital Grievance Management
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
          A secure, transparent, and efficient way to submit and track college complaints. Your voice matters, and we ensure it is heard.
        </p>
        <div className="hero-buttons" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/login" className="btn btn-primary">Submit a Complaint</Link>
          <Link to="/register" className="btn btn-outline">Create an Account</Link>
        </div>
      </header>

      <section className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel text-center">
          <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '1rem', borderRadius: '50%', display: 'inline-flex', marginBottom: '1rem' }}>
            <FileText size={32} color="var(--accent-primary)" />
          </div>
          <h3>Easy Submission</h3>
          <p style={{ color: 'var(--text-muted)' }}>Submit your grievances with attachments in a few simple steps. Categorize appropriately for fast tracking.</p>
        </div>

        <div className="glass-panel text-center">
          <div style={{ background: 'rgba(236, 72, 153, 0.2)', padding: '1rem', borderRadius: '50%', display: 'inline-flex', marginBottom: '1rem' }}>
            <Clock size={32} color="var(--accent-secondary)" />
          </div>
          <h3>Real-time Tracking</h3>
          <p style={{ color: 'var(--text-muted)' }}>Monitor the exact status of your complaint as it flows through the respective departments to get resolved.</p>
        </div>

        <div className="glass-panel text-center">
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '50%', display: 'inline-flex', marginBottom: '1rem' }}>
            <CheckCircle size={32} color="var(--success)" />
          </div>
          <h3>Transparent Resolution</h3>
          <p style={{ color: 'var(--text-muted)' }}>Get notified immediately when your problem is sorted, and provide your feedback on the resolution.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
