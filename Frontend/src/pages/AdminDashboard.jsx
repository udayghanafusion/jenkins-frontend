import React, { useState } from 'react';
import AdminSidebar from '../components/Dashboard/AdminSidebar';
import Navbar from '../components/Dashboard/Navbar';
import { Outlet } from 'react-router-dom';

const AdminDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Sidebar open/close state
  const [isHovered, setIsHovered] = useState(false); // Sidebar hover state

  return (
    <div className="flex">
      {/* Sidebar with Toggle Control and Hover Functionality */}
      <AdminSidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        isHovered={isHovered}
        setIsHovered={setIsHovered}
      />

      {/* Main Content - Adjusts based on Sidebar State */}
      <div
        className={`transition-all duration-300 flex-1 bg-gray-100 h-screen ${
          isHovered || isSidebarOpen ? "ml-64" : "ml-20"
        }`}
      >
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
};

export default AdminDashboard;