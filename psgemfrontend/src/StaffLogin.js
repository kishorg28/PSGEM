// src/Login.js
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Login.css';

function Login() {
  const location = useLocation();
  const userType = location.state?.userType; // You can use this if you have different user types
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState(null); // State for error messages
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Clear previous errors

    try {
      const response = await fetch('http://localhost:5000/facultylogin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Login successful:', data);

        // Save the faculty email and user session info in local storage
        localStorage.setItem('facultyEmail', formData.email); // Store email directly
        localStorage.setItem('user', JSON.stringify(data.user)); // Store user data

        navigate('/staff/home'); // Redirect after successful login
      } else {
        setError(data.msg || 'Login failed');
      }
    } catch (error) {
      console.error('Error:', error);
      setError('Server error. Please try again later.');
    }
  };

  const handleSignupNavigation = () => {
    navigate('/StaffRegister');
  };

  return (
    <div className="login-container">
      <div className="left-section">
        <img src="/logo.png" alt="PSG EM Logo" className="emblem-image" />
        <div className="emblem-text">
          <p>PSG EM</p>
          <p>Knowledge and Service</p>
        </div>
      </div>

      <div className="right-section">
        <h2>Welcome Back Sir/Madam</h2>
        {error && <p className="error-message">{error}</p>} {/* Display error */}
        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter Your Email"
            className="input-field"
            value={formData.email}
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

          <button type="submit" className="login-button">Login</button>

          <p className="signup-text">
            Don't have an account?{' '}
            <button
              type="button"
              className="signup-link"
              onClick={handleSignupNavigation}
            >
              Sign up
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
