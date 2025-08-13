import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate(); // Initialize navigate

  const handleProfileClick = () => {
    navigate('/student/clubs'); // Navigate to the Club page
  };
  const handleHomeClick = () => {
    navigate('/student/home');
  };
  const handleEventClick = () => {
    navigate('/student/event');
  }
  const handleGuestClick = () => {
    navigate('/student/guest');
  }
  const handleWorkshopClick = () => {
    navigate('/student/workshop');
  }
  const handleRecruitmentClick = () => {
    navigate('/student/recruitment');
  }

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <button className="hamburger-icon" onClick={toggleSidebar}>
        &#9776; {/* Hamburger icon */}
      </button>
      <ul className="nav-links">
        <li onClick={handleHomeClick}>
          <img className="icon" src='/images/Home.png'></img>
          {isOpen && <span className="icon-text">Home</span>}
        </li >
        <li onClick={handleEventClick}>
        <img className="icon" src='/images/Events.png'></img>
          {isOpen && <span className="icon-text">Events</span>}
        </li>
        <li onClick={handleProfileClick}> {/* Handle Profile Click */}
          <img className="icon" src='/images/Club.png'></img>
          {isOpen && <span className="icon-text">Club details</span>}
        </li>
        <li onClick={handleWorkshopClick}>
        <img className="icon" src='/images/Workshop.png'></img>
          {isOpen && <span className="icon-text">Workshop</span>}
        </li>
        <li onClick={handleGuestClick}>
        <img className="icon" src='/images/Guest.png'></img>
          {isOpen && <span className="icon-text">Guest lecture</span>}
        </li>
        <li  onClick={handleRecruitmentClick}>
        <img className="icon" src='/images/Recruitments.png'></img>
          {isOpen && <span className="icon-text">Recruitment</span>}
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
