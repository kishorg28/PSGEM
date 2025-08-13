// src/Login.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSignupNavigation = () => {
    navigate('/ClubAdminRegister');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/clublogin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Email: formData.email, password: formData.password })
      });

      const data = await response.json();

      if (response.ok) {
        console.log(data.msg); // Login successful message
        navigate('/clubadmin/home');
      } else {
        alert(data.msg); // Show error message
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Server error. Please try again later.');
    }
  };

  return (
    <div className="login-container">
      <div className="left-section">
        <img src="/logo.png" alt="PSG EM Logo" className="emblem-image" />
      </div>
      <div className="right-section">
        <h2>Welcome Back Club Admins</h2>
        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter Your Email"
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
