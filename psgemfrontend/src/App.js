// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './Signup';
import StaffApp from './StaffApp'; // Import StaffApp
import ClubAdminApp from './ClubAdminApp'; // Import ClubAdminApp
import StudentApp from './StudentApp'; // Import StudentApp
import ClubAdminRegister from './ClubAdminRegister';
import StaffRegister from './StaffRegister';
import StudentRegister from './StudentRegister';
import ClubAdminLogin from './ClubAdminLogin';
import StaffLogin from './StaffLogin';
import StudentLogin from './StudentLogin';
import Studentdp from './Studentdp';
import Staffdp from './Staffdp';
import Clubdp from './Clubdp';
function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} /> 
        <Route path='/ClubAdminRegister' element={<ClubAdminRegister/>}/>
        <Route path='/StaffRegister' element={<StaffRegister/>}/>
        <Route path='/StudentRegister' element={<StudentRegister/>}/>
        <Route path='/ClubAdminLogin' element={<ClubAdminLogin/>}/>
        <Route path='/StaffLogin' element={<StaffLogin/>}/>
        <Route path='/StudentLogin' element={<StudentLogin/>}/>
        <Route path='/Studentdp' element={<Studentdp/>}/>
        <Route path='/Staffdp' element={<Staffdp/>}/>
        <Route path='/Clubdp' element={<Clubdp/>}/>
        
        
        {/* Role-specific Routes */}
        <Route path="/staff/*" element={<StaffApp/>} />
        <Route path="/clubadmin/*" element={<ClubAdminApp toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />} />
        <Route path="/student/*" element={<StudentApp toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />} />
      </Routes>
    </Router>
  );
}

export default App;
