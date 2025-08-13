import React, { useState } from 'react';
import Csidebar from './Csidebar';
import Header from './Header';
import './LayoutC.css';

const LayoutC = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="club-layout">
      <Header />
      <Csidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className={`club-main-content ${!isSidebarOpen ? 'club-sidebar-closed' : ''}`}>
        {children}
      </div>
    </div>
  );
};

export default LayoutC;
