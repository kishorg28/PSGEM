import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Permissions from './component/Permissions'; // Import Permissions component

const StaffApp = () => {
  return (
    <div className="App">
      <Permissions />
      {/* Add additional staff-specific routes here if needed */}
    </div>
  );
};

export default StaffApp;
