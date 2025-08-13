import React from 'react';
import './ProfilePage.css';

function Studentdp() {
  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>Profile</h2>
      </div>
      <div className="profile-body">
        <div className="profile-image-section">
          <img
            src="/images/display_profile.png"
            alt="Profile"
            className="profile-image"
          />
        </div>
        <div className="profile-info">
          <div className="info-item">
            <img src="/images/name.png" alt="User Icon" className="icon" />
            <div>
              <p>Name</p>
              <h4>XXXXXX</h4>
            </div>
          </div>

          <div className="info-item">
            <img src="/images/rollnumber.png" alt="User Icon" className="icon" />
            <div>
              <p>Roll Number</p>
              <h4>XXXXXX</h4>
            </div>
          </div>
          <div className="info-item">
            <img src="/images/Department.png" alt="Phone Icon" className="icon" />
            <div>
              <p>Department</p>
              <h4>Computer Science</h4>
            </div>
            </div>

          <div className="info-item">
            <img src="/images/mail.png" alt="Mail Icon" className="icon" />
            <div>
              <p>Mail</p>
              <h4>XXXX@gmail.com</h4>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default Studentdp;
