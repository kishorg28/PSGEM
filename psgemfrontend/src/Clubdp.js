import React from 'react';
import './ProfilePage.css';

function Clubdp() {
  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>Profile</h2>
      </div>
      <div className="profile-body">
        <div className="profile-image-section">
          <img
            src="/images/finger.png"
            alt="Profile"
            className="profile-image"
          />
        </div>
        <div className="profile-info">
          <div className="info-item">
            <img src="/images/name.png" alt="User Icon" className="icon" />
            <div>
              <p>Name</p>
              <h4>Cyber Security</h4>
            </div>
          </div>
          <div className="info-item">
            <img src="/images/mail.png" alt="Mail Icon" className="icon" />
            <div>
              <p>Mail</p>
              <h4>cybersecuritypsg@gmail.com</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Clubdp;
