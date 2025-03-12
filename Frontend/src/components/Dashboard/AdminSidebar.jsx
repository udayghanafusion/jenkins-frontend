import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  FaBuilding,
  FaTachometerAlt,
  FaUsers,
  FaCalendarAlt,
  FaFile,
  FaShieldAlt,
  FaClock,
  FaLaptop,
} from "react-icons/fa";
import logo from "../../assets/logo.jpg";

const AdminSidebar = ({ isOpen, setIsOpen, isHovered, setIsHovered }) => {
  const location = useLocation();
  
    // Collapse sidebar when navigating
    React.useEffect(() => {
      setIsOpen(false);
    }, [location.pathname]);

  return (
    <div
      className={`bg-gray-800 text-white h-screen fixed left-0 top-0 bottom-0 z-50 transition-all duration-300 ${
        isHovered || isOpen ? "w-64" : "w-20"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Sidebar Header with Toggle Button */}
      <div className="bg-teal-700 h-16 flex items-center justify-between px-4 space-x-1">
        <img
          src={logo}
          alt="Logo"
          className={`h-10 transition-all duration-300 ${
            isHovered || isOpen ? "w-28 h-10" : "w-13 h-8"
          } invert mix-blend-lighten brightness-1000 contrast-200`}
        />
        
      </div>

      {/* Sidebar Menu */}
      <div className="px-4 mt-4 space-y-2">
        <NavLink
          to="/admin/dashboard"
          end
          className={({ isActive }) =>
            `${
              isActive
                ? "bg-teal-500 text-white"
                : "text-gray-300 hover:bg-gray-700"
            } flex items-center py-3 px-4 rounded-md transition-all`
          }
        >
          <FaTachometerAlt />
          {(isHovered || isOpen) && <span className="ml-3">Dashboard</span>}
        </NavLink>

        <NavLink
          to="/admin/dashboard/employees"
          className={({ isActive }) =>
            `${
              isActive
                ? "bg-teal-500 text-white"
                : "text-gray-300 hover:bg-gray-700"
            } flex items-center py-3 px-4 rounded-md transition-all`
          }
        >
          <FaUsers />
          {(isHovered || isOpen) && <span className="ml-3">Employees</span>}
        </NavLink>

        <NavLink
          to="/admin/dashboard/departments"
          className={({ isActive }) =>
            `${
              isActive
                ? "bg-teal-500 text-white"
                : "text-gray-300 hover:bg-gray-700"
            } flex items-center py-3 px-4 rounded-md transition-all`
          }
        >
          <FaBuilding />
          {(isHovered || isOpen) && <span className="ml-3">Departments</span>}
        </NavLink>

        <NavLink
          to="/admin/dashboard/leaves"
          className={({ isActive }) =>
            `${
              isActive
                ? "bg-teal-500 text-white"
                : "text-gray-300 hover:bg-gray-700"
            } flex items-center py-3 px-4 rounded-md transition-all`
          }
        >
          <FaCalendarAlt />
          {(isHovered || isOpen) && <span className="ml-3">Leaves</span>}
        </NavLink>

        <NavLink
          to="/admin/dashboard/attendance"
          className={({ isActive }) =>
            `${
              isActive
                ? "bg-teal-500 text-white"
                : "text-gray-300 hover:bg-gray-700"
            } flex items-center py-3 px-4 rounded-md transition-all`
          }
        >
          <FaClock />
          {(isHovered || isOpen) && <span className="ml-3">Attendance</span>}
        </NavLink>

        <NavLink
          to="/admin/dashboard/access"
          className={({ isActive }) =>
            `${
              isActive
                ? "bg-teal-500 text-white"
                : "text-gray-300 hover:bg-gray-700"
            } flex items-center py-3 px-4 rounded-md transition-all`
          }
        >
          <FaShieldAlt />
          {(isHovered || isOpen) && <span className="ml-3">Access</span>}
        </NavLink>

        <NavLink
          to="/admin/dashboard/assets"
          className={({ isActive }) =>
            `${
              isActive
                ? "bg-teal-500 text-white"
                : "text-gray-300 hover:bg-gray-700"
            } flex items-center py-3 px-4 rounded-md transition-all`
          }
        >
          <FaLaptop />
          {(isHovered || isOpen) && <span className="ml-3">Assets</span>}
        </NavLink>

        <NavLink
          to="/admin/dashboard/documents"
          className={({ isActive }) =>
            `${
              isActive
                ? "bg-teal-500 text-white"
                : "text-gray-300 hover:bg-gray-700"
            } flex items-center py-3 px-4 rounded-md transition-all`
          }
        >
          <FaFile />
          {(isHovered || isOpen) && <span className="ml-3">Documents</span>}
        </NavLink>
      </div>
    </div>
  );
};

export default AdminSidebar;