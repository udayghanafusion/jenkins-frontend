import React, { useState } from 'react';
import HrSidebar from '../components/Dashboard/HrSideBar';
import Navbar from '../components/Dashboard/Navbar';
import { Outlet } from 'react-router-dom';

const HrDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Sidebar state moved here

  return (
    <div className="flex">
      {/* Sidebar with Toggle Control */}
      <HrSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Content - Adjusts based on Sidebar State */}
      <div className={`transition-all duration-300 ${isSidebarOpen ? "ml-64" : "ml-20"} flex-1 bg-gray-100 h-screen`}>
        <Navbar isSidebarOpen={isSidebarOpen} />
        <Outlet />
      </div>
    </div>
  );
};

export default HrDashboard;
