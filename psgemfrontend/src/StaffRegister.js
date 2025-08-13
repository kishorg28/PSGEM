import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

function StaffRegister() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    phno: '',
    password: '',
  });

  const [error, setError] = useState(null); // State to store any error messages
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/facultyregister', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Registration successful:', data);
        // Save user info in local storage
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/staff/home'); // Redirect to staff home page
      } else {
        // If registration fails, set error message
        setError(data.msg || 'Registration failed');
      }
    } catch (error) {
      console.error('Error:', error);
      setError('Server error. Please try again later.');
    }
  };

  const handleLoginNavigation = () => {
    navigate('/StaffLogin');
  };

  return (
    <div className="register-container">
      <div className="left-section">
        <h2>Create an Account</h2>
        {error && <p className="error-message">{error}</p>} {/* Display error if any */}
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

          <label htmlFor="phone">Phone Number</label>
          <input
            type="text"
            id="phone"
            name="phno"
            placeholder="Enter Your Phone no"
            className="input-field"
            value={formData.phno}
            onChange={handleChange}
            required
          />

          <label htmlFor="department">Department</label>
          <input
            type="text"
            id="department"
            name="department"
            placeholder="Enter Your Department"
            className="input-field"
            value={formData.department}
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

export default StaffRegister;
