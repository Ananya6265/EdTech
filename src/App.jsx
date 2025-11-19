import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import VirtualClassroom from "./pages/VirtualClassroom";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div className="app-root">
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/classroom" element={<VirtualClassroom />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<div style={{padding:40}}>Page not found</div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
