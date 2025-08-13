// src/component/Layout.js
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import './Layout.css';

const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="layout">
      <Header />
      <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
      <div className={`main-content ${isOpen ? '' : 'sidebar-closed'}`}>
        {children}
      </div>
    </div>
  );
};

export default Layout;
