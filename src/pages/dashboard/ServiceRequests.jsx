import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuthStore } from '../../store/useAuthStore';
import { Wrench, Plus, CheckCircle, Clock, AlertTriangle, AlertCircle } from 'lucide-react';
import './ServiceRequests.css';

const ServiceRequests = () => {
  const { profile } = useAuthStore();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    equipment_name: '',
    issue_description: '',
    priority: 'medium'
  });

  const fetchRequests = async () => {
    setLoading(true);
    if (!profile?.id) return;
    
    const { data, error } = await supabase
      .from('service_requests')
      .select('*')
      .eq('buyer_id', profile.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setRequests(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRequests();
  }, [profile?.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.equipment_name || !formData.issue_description) return;

    const { error } = await supabase
      .from('service_requests')
      .insert({
        buyer_id: profile.id,
        equipment_name: formData.equipment_name,
        issue_description: formData.issue_description,
        priority: formData.priority,
        status: 'pending'
      });

    if (!error) {
      setFormData({ equipment_name: '', issue_description: '', priority: 'medium' });
      setShowForm(false);
      fetchRequests();
    } else {
      alert('Failed to submit request. Please try again.');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved': return <CheckCircle size={16} color="#10b981" />;
      case 'in_progress': return <Clock size={16} color="#f59e0b" />;
      default: return <AlertCircle size={16} color="#64748b" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return '#dc2626'; // Red
      case 'high': return '#f97316'; // Orange
      case 'medium': return '#f59e0b'; // Amber
      case 'low': return '#10b981'; // Green
      default: return '#64748b';
    }
  };

  return (
    <div className="service-requests-container">
      <div className="section-header-modern">
        <div>
          <h2>Service Requests</h2>
          <p>Track and manage your equipment service tickets.</p>
        </div>
        <button className="primary-btn-new" onClick={() => setShowForm(!showForm)}>
          <Plus size={18} />
          {showForm ? 'Cancel' : 'New Request'}
        </button>
      </div>

      {showForm && (
        <div className="form-card-glass">
          <h3>Raise a New Service Request</h3>
          <form onSubmit={handleSubmit} className="sr-form">
            <div className="form-group">
              <label>Equipment Name / Model</label>
              <input
                type="text"
                placeholder="e.g. GE MRI Scanner Optima MR360"
                value={formData.equipment_name}
                onChange={(e) => setFormData({...formData, equipment_name: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Issue Description</label>
              <textarea
                placeholder="Describe the issue in detail..."
                rows="4"
                value={formData.issue_description}
                onChange={(e) => setFormData({...formData, issue_description: e.target.value})}
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label>Priority Level</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
              >
                <option value="low">Low (Routine Maintenance)</option>
                <option value="medium">Medium (Standard Issue)</option>
                <option value="high">High (Impacting Operations)</option>
                <option value="critical">Critical (Equipment Down)</option>
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn-emerald">
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="requests-list">
        {loading ? (
          <p>Loading your requests...</p>
        ) : requests.length === 0 ? (
          <div className="empty-state">
            <Wrench size={48} color="#cbd5e1" />
            <p>You haven't raised any service requests yet.</p>
          </div>
        ) : (
          requests.map(req => (
            <div key={req.id} className="sr-card">
              <div className="sr-header">
                <div className="sr-title">
                  <h4>{req.equipment_name}</h4>
                  <span className="sr-date">{new Date(req.created_at).toLocaleDateString()}</span>
                </div>
                <div className="sr-badges">
                  <span className="badge-status" style={{ borderColor: getStatusIcon(req.status).props.color }}>
                    {getStatusIcon(req.status)}
                    <span style={{ color: getStatusIcon(req.status).props.color }}>
                      {req.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </span>
                  <span className="badge-priority" style={{ backgroundColor: `${getPriorityColor(req.priority)}15`, color: getPriorityColor(req.priority) }}>
                    <AlertTriangle size={12} />
                    {req.priority.toUpperCase()}
                  </span>
                </div>
              </div>
              <p className="sr-desc">{req.issue_description}</p>
              <div className="sr-footer">
                <span className="sr-id">ID: #{req.id.substring(0, 8)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ServiceRequests;
