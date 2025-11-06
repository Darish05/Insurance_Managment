import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container">
      <div style={{ 
        background: 'white', 
        padding: '3rem', 
        borderRadius: '10px', 
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
      }}>
        <h1 style={{ 
          fontSize: '3rem', 
          marginBottom: '1rem', 
          color: '#667eea',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem'
        }}>
          🛡️ Insurance Policy Management
        </h1>
        <p style={{ 
          fontSize: '1.25rem', 
          color: '#666', 
          marginBottom: '2rem' 
        }}>
          Secure and efficient management of your insurance policies
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem',
          margin: '3rem 0'
        }}>
          <div style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>🔐 Secure Authentication</h3>
            <p style={{ color: '#666' }}>JWT-based secure login and registration system</p>
          </div>
          <div style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>📋 Policy Management</h3>
            <p style={{ color: '#666' }}>Create, update, and delete insurance policies</p>
          </div>
          <div style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>👤 User Profiles</h3>
            <p style={{ color: '#666' }}>Personalized dashboard for each user</p>
          </div>
        </div>

        {!isAuthenticated ? (
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
            <Link to="/register">
              <button className="btn btn-primary" style={{ width: 'auto', padding: '1rem 2rem' }}>
                Get Started - Register
              </button>
            </Link>
            <Link to="/login">
              <button className="btn btn-secondary" style={{ width: 'auto', padding: '1rem 2rem' }}>
                Login
              </button>
            </Link>
          </div>
        ) : (
          <Link to="/dashboard">
            <button className="btn btn-primary" style={{ width: 'auto', padding: '1rem 2rem' }}>
              Go to Dashboard
            </button>
          </Link>
        )}

        <div style={{ marginTop: '3rem', padding: '2rem', background: '#f0f0f0', borderRadius: '8px' }}>
          <h2 style={{ color: '#333', marginBottom: '1rem' }}>Features</h2>
          <ul style={{ 
            textAlign: 'left', 
            maxWidth: '600px', 
            margin: '0 auto',
            color: '#666',
            lineHeight: '2'
          }}>
            <li>✅ Secure user registration and authentication</li>
            <li>✅ Default user "darish" available for testing</li>
            <li>✅ Protected routes for authenticated users only</li>
            <li>✅ CRUD operations for insurance policies</li>
            <li>✅ Multiple insurance types: Health, Life, Vehicle, Home, Travel</li>
            <li>✅ User profile management</li>
            <li>✅ Responsive design for all devices</li>
            <li>✅ Static deployment - no backend required!</li>
            <li>✅ Data persistence using browser localStorage</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
