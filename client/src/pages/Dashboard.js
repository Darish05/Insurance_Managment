import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { policyAPI } from '../utils/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState(null);
  const [formData, setFormData] = useState({
    policyType: 'Health',
    policyName: '',
    coverageAmount: '',
    premium: '',
    startDate: '',
    endDate: '',
    description: ''
  });

  useEffect(() => {
    fetchPolicies();
  }, []);

  const fetchPolicies = async () => {
    try {
      setLoading(true);
      const response = await policyAPI.getAllPolicies();
      setPolicies(response.data.policies);
      setError('');
    } catch (err) {
      setError('Failed to fetch policies');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingPolicy) {
        await policyAPI.updatePolicy(editingPolicy._id, formData);
      } else {
        await policyAPI.createPolicy(formData);
      }
      
      setShowModal(false);
      resetForm();
      fetchPolicies();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save policy');
    }
  };

  const handleEdit = (policy) => {
    setEditingPolicy(policy);
    setFormData({
      policyType: policy.policyType,
      policyName: policy.policyName,
      coverageAmount: policy.coverageAmount,
      premium: policy.premium,
      startDate: policy.startDate.split('T')[0],
      endDate: policy.endDate.split('T')[0],
      description: policy.description || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this policy?')) {
      try {
        await policyAPI.deletePolicy(id);
        fetchPolicies();
      } catch (err) {
        setError('Failed to delete policy');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      policyType: 'Health',
      policyName: '',
      coverageAmount: '',
      premium: '',
      startDate: '',
      endDate: '',
      description: ''
    });
    setEditingPolicy(null);
  };

  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Active':
        return 'status-active';
      case 'Pending':
        return 'status-pending';
      case 'Expired':
        return 'status-expired';
      default:
        return '';
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="container">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Insurance Policy Dashboard</h1>
          <p className="dashboard-subtitle">
            Welcome back, {user?.name}! Manage your insurance policies here.
          </p>
          <button 
            onClick={openCreateModal}
            className="btn btn-primary"
            style={{ marginTop: '1rem' }}
          >
            + Add New Policy
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {policies.length === 0 ? (
          <div className="no-data">
            <h3>No policies found</h3>
            <p>Click "Add New Policy" to create your first insurance policy.</p>
          </div>
        ) : (
          <div className="policy-grid">
            {policies.map((policy) => (
              <div key={policy._id} className="policy-card">
                <div className="policy-header">
                  <h3 className="policy-type">{policy.policyType}</h3>
                  <span className={`policy-status ${getStatusClass(policy.status)}`}>
                    {policy.status}
                  </span>
                </div>
                <div className="policy-details">
                  <p><strong>Policy:</strong> {policy.policyName}</p>
                  <p><strong>Policy No:</strong> {policy.policyNumber}</p>
                  <p><strong>Coverage:</strong> ₹{policy.coverageAmount.toLocaleString()}</p>
                  <p><strong>Premium:</strong> ₹{policy.premium.toLocaleString()}/month</p>
                  <p><strong>Start Date:</strong> {new Date(policy.startDate).toLocaleDateString()}</p>
                  <p><strong>End Date:</strong> {new Date(policy.endDate).toLocaleDateString()}</p>
                  {policy.description && (
                    <p><strong>Description:</strong> {policy.description}</p>
                  )}
                </div>
                <div className="policy-actions">
                  <button 
                    onClick={() => handleEdit(policy)}
                    className="btn btn-primary"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(policy._id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editingPolicy ? 'Edit Policy' : 'Create New Policy'}</h2>
                <button onClick={closeModal} className="modal-close">×</button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Policy Type</label>
                  <select
                    name="policyType"
                    className="form-select"
                    value={formData.policyType}
                    onChange={handleChange}
                    required
                  >
                    <option value="Health">Health Insurance</option>
                    <option value="Life">Life Insurance</option>
                    <option value="Vehicle">Vehicle Insurance</option>
                    <option value="Home">Home Insurance</option>
                    <option value="Travel">Travel Insurance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Policy Name</label>
                  <input
                    type="text"
                    name="policyName"
                    className="form-input"
                    value={formData.policyName}
                    onChange={handleChange}
                    placeholder="e.g., Family Health Plan"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Coverage Amount (₹)</label>
                  <input
                    type="number"
                    name="coverageAmount"
                    className="form-input"
                    value={formData.coverageAmount}
                    onChange={handleChange}
                    placeholder="e.g., 500000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Premium (₹/month)</label>
                  <input
                    type="number"
                    name="premium"
                    className="form-input"
                    value={formData.premium}
                    onChange={handleChange}
                    placeholder="e.g., 5000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    className="form-input"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    className="form-input"
                    value={formData.endDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description (Optional)</label>
                  <input
                    type="text"
                    name="description"
                    className="form-input"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Additional details about the policy"
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    {editingPolicy ? 'Update Policy' : 'Create Policy'}
                  </button>
                  <button 
                    type="button" 
                    onClick={closeModal} 
                    className="btn btn-secondary"
                    style={{ flex: 1 }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
