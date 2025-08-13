// src/StudentApp.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './component/Layout'; // Adjust path if necessary
import Home from './component/Home'; // Adjust path if necessary
import Club from './component/Club'; // Adjust path if necessary
import Wingdet from './component/Wingdet'; // Adjust path if necessary
import Event from './component/Event'; // Adjust path if necessary
import GuestLectureList from './component/Guest'; // Adjust path if necessary
import WorkshopList from './component/Workshop'; // Adjust path if necessary
import RecruitmentPage from './component/Recruitment'; // Adjust path if necessary

const StudentApp = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/clubs" element={<Club />} />
        <Route path="/clubs/:id/details" element={<Wingdet />} />
        <Route path="/event" element={<Event />} />
        <Route path="/guest" element={<GuestLectureList />} />
        <Route path="/workshop" element={<WorkshopList />} />
        <Route path="/recruitment" element={<RecruitmentPage />} />
        <Route path="/" element={<Home />} /> {/* Default route */}
      </Routes>
    </Layout>
  );
};

export default StudentApp;
