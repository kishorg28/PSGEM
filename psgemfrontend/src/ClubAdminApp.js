// src/ClubAdminApp.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LayoutC from './component/LayoutC'; // Adjusted path
import Clubadmin from './component/Clubadmin'; // Adjusted path
import Dashboard from './component/ClubDashboard'; // Adjusted path
import ClubProfile from './component/ClubProfile'; // Adjusted path
import EventForm from './component/EventForm';

const ClubAdminApp = ({ toggleSidebar, isSidebarOpen }) => {
  return (
    <LayoutC>
      <div className="app-container">
        <div className={`content ${isSidebarOpen ? 'content-open' : 'content-closed'}`}>
          <Routes>
            <Route path="/home" element={<ClubProfile />} />
            <Route path="/clubs" element={<Dashboard />} />
            <Route path="/eventform" element={<EventForm />} />
            <Route path="/event" element={<Clubadmin />} />
            <Route path="/" element={<ClubProfile />} /> {/* Default route */}
          </Routes>
        </div>
      </div>
    </LayoutC>
  );
};

export default ClubAdminApp;
