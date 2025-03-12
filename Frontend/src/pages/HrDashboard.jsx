import React, { useState } from 'react';
import HrSidebar from '../components/Dashboard/HrSideBar';
import Navbar from '../components/Dashboard/Navbar';
import { Outlet } from 'react-router-dom';

const HrDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex">

      <HrSidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        isHovered={isHovered} 
        setIsHovered={setIsHovered} 
      />
      <div
        className={`transition-all duration-300 flex-1 bg-gray-100 h-screen ${
          isHovered || isSidebarOpen ? "ml-64" : "ml-20"
        }`}
      >
        <Navbar isSidebarOpen={isSidebarOpen} />
        <Outlet />
      </div>
    </div>
  );
};

export default HrDashboard;