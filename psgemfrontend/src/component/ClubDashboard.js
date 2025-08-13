import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate hook
import './ClubDashboard.css';

const Dashboard = () => {
  const [images, setImages] = useState({
    events: 'https://thomasdigital.com/wp-content/uploads/2021/09/Arnold-Itkin-LLP-1-37.jpg',
    guestLecture: 'https://thomasdigital.com/wp-content/uploads/2021/09/Arnold-Itkin-LLP-1-37.jpg',
    recruitment: 'https://thomasdigital.com/wp-content/uploads/2021/09/Arnold-Itkin-LLP-1-37.jpg',
    workshop: 'https://thomasdigital.com/wp-content/uploads/2021/09/Arnold-Itkin-LLP-1-37.jpg',
  });

  const navigate = useNavigate(); // Create navigate function

  const handleImageUpload = (event, key) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImages(prevImages => ({
        ...prevImages,
        [key]: imageUrl,
      }));
    }
  };

  // Function to handle "+" button click and navigate to EventForm
  const handlePlusClick = () => {
    navigate('/clubadmin/eventform');
  };

  return (
    <div className="club-dashboard-container">
      <header className="club-header">
        <h1>PSG College of Technology</h1>
      </header>

      <div className="club-card-wrapper">
        <div
          className="club-card"
          style={{
            backgroundImage: images.events ? `url(${images.events})` : 'none',
          }}
        >
          <div className="club-card-content">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'events')}
              className="club-file-input"
              id="eventsFileInput"
            />
            <span
              className="club-plus-sign"
              onClick={handlePlusClick} // Navigate to EventForm
            >
              +
            </span>
            <p>Events</p>
          </div>
        </div>

        <div
          className="club-card"
          style={{
            backgroundImage: images.guestLecture ? `url(${images.guestLecture})` : 'none',
          }}
        >
          <div className="club-card-content">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'guestLecture')}
              className="club-file-input"
              id="guestLectureFileInput"
            />
            <span
              className="club-plus-sign"
              onClick={handlePlusClick} // Navigate to EventForm
            >
              +
            </span>
            <p>Guest Lecture</p>
          </div>
        </div>

        <div
          className="club-card"
          style={{
            backgroundImage: images.recruitment ? `url(${images.recruitment})` : 'none',
          }}
        >
          <div className="club-card-content">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'recruitment')}
              className="club-file-input"
              id="recruitmentFileInput"
            />
            <span
              className="club-plus-sign"
              onClick={handlePlusClick} // Navigate to EventForm
            >
              +
            </span>
            <p>Recruitment</p>
          </div>
        </div>

        <div
          className="club-card"
          style={{
            backgroundImage: images.workshop ? `url(${images.workshop})` : 'none',
          }}
        >
          <div className="club-card-content">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, 'workshop')}
              className="club-file-input"
              id="workshopFileInput"
            />
            <span
              className="club-plus-sign"
              onClick={handlePlusClick} // Navigate to EventForm
            >
              +
            </span>
            <p>Workshop</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
