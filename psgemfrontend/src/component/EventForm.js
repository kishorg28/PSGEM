// src/EventForm.js
import React, { useState } from 'react';
import './EventForm.css';

function EventForm() {
  const [formData, setFormData] = useState({
    eventName: '',
    clubName: '',
    department: '',
    description: '',
    date: '',
    time: '',
    place: '',
    prize: '',
    register: '' // Added this field to match API
  });
  const [eventImage, setEventImage] = useState(''); // Store image URL as a string

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleImageUpload = (e) => {
    setEventImage(e.target.value); // Set event image URL from input
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Construct data to match the backend schema
    const eventData = {
      Eventname: formData.eventName,
      Club: formData.clubName,
      description: formData.description,
      profileImg: eventImage,
      prize: formData.prize,
      location: formData.place,
      date: formData.date,
      register: formData.register,
    };

    try {
      const response = await fetch('http://localhost:5000/addevents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
      });

      const result = await response.json();

      if (response.ok) {
        alert(result.msg);
      } else {
        alert(result.msg || 'Error submitting event.');
      }
    } catch (error) {
      console.error('Error submitting event:', error);
      alert('Server error. Please try again later.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="event-form">
      <h2>Create Event</h2>

      <div className="form-group">
        <label>Event Name:</label>
        <input
          type="text"
          name="eventName"
          value={formData.eventName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Club Name:</label>
        <input
          type="text"
          name="clubName"
          value={formData.clubName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Department:</label>
        <input
          type="text"
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Description:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          required
        />
      </div>

      <div className="form-group">
        <label>Date:</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Time:</label>
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Place:</label>
        <input
          type="text"
          name="place"
          value={formData.place}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Prize:</label>
        <input
          type="text"
          name="prize"
          value={formData.prize}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Register:</label>
        <input
          type="text"
          name="register"
          value={formData.register}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Upload Event Image URL:</label>
        <input
          type="text"
          placeholder="Add image URL or link"
          value={eventImage}
          onChange={handleImageUpload}
        />
      </div>

      <button type="submit" className="submit-button">Add Event</button>
    </form>
  );
}

export default EventForm;
