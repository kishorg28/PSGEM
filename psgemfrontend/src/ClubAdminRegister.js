import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

function ClubAdminRegister() {
  const [formData, setFormData] = useState({
    name: '',
    Email: '', // Use "Email" to match backend schema
    password: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/clubregister', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();

      if (response.ok) {
        // Save club name to localStorage for access across pages
        localStorage.setItem('clubName', formData.name);

        // Navigate to club admin home page
        navigate('/clubadmin/home');
      } else {
        alert(data.msg || 'Error registering. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert('Server error. Please try again later.');
    }
  };

  const handleLoginNavigation = () => {
    navigate('/ClubAdminLogin');
  };

  return (
    <div className="register-container">
      <div className="left-section">
        <h2>Create an Account</h2>
        <form className="register-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter Your Name"
            className="input-field"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="Email">Email</label> {/* Ensure "Email" matches backend */}
          <input
            type="email"
            id="Email"
            name="Email"
            placeholder="Enter Your Email"
            className="input-field"
            value={formData.Email}
            onChange={handleChange}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter Your Password"
            className="input-field"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="register-button">Sign-up</button>

          <p className="signin-text">
            Already have an account?{' '}
            <button
              type="button"
              className="signin-link"
              onClick={handleLoginNavigation}
            >
              Sign in
            </button>
          </p>
        </form>
      </div>

      <div className="right-section">
        <h2>PSG College Of Technology</h2>
        <img
          src="/logo.png"
          alt="PSG EM Logo"
          className="emblem-image"
        />
      </div>
    </div>
  );
}

export default ClubAdminRegister;
