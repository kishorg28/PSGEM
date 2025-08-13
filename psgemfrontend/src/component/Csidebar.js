import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Csidebar.css';

const Csidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate('/clubadmin/clubs');
  };
  const handleHomeClick = () => {
    navigate('/clubadmin/home');
  };
  const handleEventClick = () => {
    navigate('/clubadmin/event');
  };

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <button className="hamburger-icon" onClick={toggleSidebar}>
        &#9776; {/* Hamburger icon */}
      </button>
      <ul className="nav-links">
        <li onClick={handleHomeClick }>
        <img className="icon" src='/images/vector.png'></img>
          {isOpen && <span className="icon-text">Club profile</span>}
        </li>
        <li onClick={handleEventClick}> {/* Handle Profile Click */}
          <img className="icon" src='/images/vector(1).png'></img>
          {isOpen && <span className="icon-text">Dashboard</span>}
        </li>
        <li onClick={handleProfileClick}>
        <img className="icon" src='/images/vector(3).png'></img>
          {isOpen && <span className="icon-text">Club admin</span>}
        </li>
        
      </ul>
    </div>






    
    
  );
};

export default Csidebar;
