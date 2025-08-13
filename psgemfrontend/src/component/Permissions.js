// src/Permissions.js
import React, { useState, useEffect } from 'react';
import './Permission.css';
import Header from './Header';

const Permissions = () => {
  const [permissionsData, setPermissionsData] = useState([]);
  const [selectedPermission, setSelectedPermission] = useState(null);
  const [error, setError] = useState(null); // State for error handling

  useEffect(() => {
    const fetchPermissions = async () => {
      try {
        const email = localStorage.getItem('facultyEmail'); // Retrieve email from local storage
        if (!email) {
          throw new Error('Email not found in local storage'); // Handle missing email
        }
        console.log('Fetching permissions for email:', email); // Added log for debugging

        const response = await fetch(`http://localhost:5000/events/pending-approval?email=${email}`);

        // Check if the response is ok
        if (!response.ok) {
          const responseBody = await response.json(); // Get the response body to read the error message
          console.error('Error fetching permissions:', responseBody);
          throw new Error(responseBody.msg); // Use the message from the server
        }

        const responseBody = await response.json();
        setPermissionsData(responseBody); // Set permissions data from response
      } catch (error) {
        console.error('Error fetching permissions:', error);
        setError(error.message); // Set error message to state for UI display
      }
    };

    fetchPermissions(); // Call the fetch function on component mount
  }, []); // Empty dependency array means this runs once

  const handleOpenModal = (permission) => {
    setSelectedPermission(permission);
  };

  const handleCloseModal = () => {
    setSelectedPermission(null);
  };

  const handleApprove = async () => {
    if (!selectedPermission) return; // Check if a permission is selected

    try {
      const response = await fetch(`http://localhost:5000/events/${selectedPermission.Eventname}/approve`, {
        method: 'PATCH',
      });

      const data = await response.json();
      if (response.ok) {
        console.log('Event approved:', data);
        setPermissionsData((prevData) =>
          prevData.filter((item) => item.Eventname !== selectedPermission.Eventname)
        ); // Remove approved item from state
        handleCloseModal(); // Close the modal
      } else {
        setError(data.msg || 'Approval failed');
      }
    } catch (error) {
      console.error('Error approving event:', error);
      setError('Server error. Please try again later.');
    }
  };

  const handleReject = async () => {
    if (!selectedPermission) return; // Check if a permission is selected

    try {
      const response = await fetch(`http://localhost:5000/events/${selectedPermission.Eventname}/reject`, {
        method: 'PATCH',
      });

      const data = await response.json();
      if (response.ok) {
        console.log('Event rejected:', data);
        setPermissionsData((prevData) =>
          prevData.filter((item) => item.Eventname !== selectedPermission.Eventname)
        ); // Remove rejected item from state
        handleCloseModal(); // Close the modal
      } else {
        setError(data.msg || 'Rejection failed');
      }
    } catch (error) {
      console.error('Error rejecting event:', error);
      setError('Server error. Please try again later.');
    }
  };

  return (
    <div>
      <Header />
      <div className="permissions-container">
        <h2>Permissions</h2>
        {error && <p className="error-message">{error}</p>} {/* Display error message */}
        {permissionsData.length === 0 ? (
          <p>No pending permissions available.</p> // Handle case with no permissions
        ) : (
          <ul className="permissions-list">
            {permissionsData.map((item, index) => (
              <li key={index} className="permission-item">
                <span>{item.Club}</span> - <span>{item.Eventname}</span>
                <button className="event-button" onClick={() => handleOpenModal(item)}>
                  View Details
                </button>
              </li>
            ))}
          </ul>
        )}

        {selectedPermission && (
          <div className="modal-overlay" onClick={handleCloseModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <img
                src={selectedPermission.profileImg || "https://via.placeholder.com/300x200"} 
                alt="Event"
                className="modal-image"
              />
              <h3>{selectedPermission.Club}</h3>
              <p>{selectedPermission.Eventname}</p>
              <p>{new Date(selectedPermission.date).toLocaleDateString()}</p> {/* Format date */}
              <p>{selectedPermission.location}</p>
              <p>
                {selectedPermission.description}
              </p>
              <button onClick={handleReject} className="reject-button">
                Reject
              </button>
              <button onClick={handleApprove} className="accept-button">
                Accept
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Permissions;
