import React, { useState } from "react";
import { X } from "lucide-react";
import { useEmployeeStore } from "../../store/employeeStore";
import axios from 'axios';

const Add = ({ onClose }) => {
  const { addEmployee } = useEmployeeStore(); 
  const [employeeData, setEmployeeData] = useState({
    fullName: "",
    email: "",
    employeeId: "",
    phoneNumber: "",
    gender: "",
    dateOfBirth: "",
    designation: "",
    jobTitle: "",
    dateOfJoining: "",
    status: "",
    department: "",
    role: "",
    address: "",
    employeeType: "",
    password: "",
    basicSalary: "",
  });

  const token = localStorage.getItem('token');
 

  // Handle input changes and update state
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEmployeeData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Employee Data:", employeeData);
  
    try {
      const response = await axios.post(
        "http://localhost:8086/api/hr/register/employee", 
        employeeData, 
        {
          headers: {
            Authorization: `Bearer ${token}`, 
          },
        }
      );
      console.log(response.data); 
  
      // Add employee to the Zustand store (this will handle localStorage updates)
      addEmployee(employeeData);
  
      // Close the modal
      onClose();
    } catch (error) {
      console.error("Error adding employee:", error.response?.data || error.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto backdrop-blur-sm bg-black/50">
      <div className="relative bg-white w-full max-w-4xl p-6 md:p-8 rounded-lg shadow-md max-h-screen overflow-y-auto">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          <X className="h-6 w-6" />
        </button>

        <h2 className="text-2xl font-bold mb-6">Add New Employee</h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={employeeData.fullName}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={employeeData.email}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>

            {/* Employee Id */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Employee Id
              </label>
              <input
                type="text"
                name="employeeId"
                value={employeeData.employeeId}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="text"
                name="phoneNumber"
                value={employeeData.phoneNumber}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Gender
              </label>
              <select
                name="gender"
                value={employeeData.gender}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              >
                <option value="">Select Gender</option>
                <option value="MALE">MALE</option>
                <option value="FEMALE">FEMALE</option>
                <option value="OTHER">OTHER</option>
              </select>
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Date of Birth
              </label>
              <input
                type="date"
                name="dateOfBirth"
                value={employeeData.dateOfBirth}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>
            {/* Designation */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
              Designation
              </label>
              <input
                type="designation"
                name="designation"
                value={employeeData.designation}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>

            {/* Job Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Job Title
              </label>
              <input
                type="text"
                name="jobTitle"
                value={employeeData.jobTitle}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>

            {/* Date of Joining */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Date of Joining
              </label>
              <input
                type="date"
                name="dateOfJoining"
                value={employeeData.dateOfJoining}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Status
              </label>
              <select
                name="status"
                value={employeeData.status}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              >
                <option value="">Select Status</option>
                <option value="ACTIVE">ACTIVE</option>
                <option value="INACTIVE">INACTIVE</option>
              </select>
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Department
              </label>
              <select
                name="department"
                value={employeeData.department}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              >
                <option value="">Select Department</option>
                <option value="React Js">React Js</option>
                <option value="Java">Java</option>
                <option value="DevOps">DevOps</option>
                <option value="HR">HR</option>
              </select>
            </div>

            {/* Employment Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Employment Type
              </label>
              <select
                name="employeeType"
                value={employeeData.employeeType}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              >
                <option value="">Select Employment Type</option>
                <option value="FULL_TIME">FULL_TIME</option>
                <option value="PART_TIME">PART_TIME</option>
                <option value="CONTRACT">CONTRACT</option>
                <option value="INTERN">INTERN</option>
              </select>
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Role
              </label>
              <select
                name="role"
                value={employeeData.role}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              >
                <option value="">Select Role</option>
                <option value="HR">HR</option>
                <option value="EMPLOYEE">EMPLOYEE</option>
                <option value="MANAGER">MANAGER</option>
              </select>
            </div>

            {/* Basic Salary */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
              Basic Salary
              </label>
              <input
                type="text"
                name="basicSalary"
                value={employeeData.basicSalary}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Address
              </label>
              <input
                type="text"
                name="address"
                value={employeeData.address}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={employeeData.password}
                onChange={handleInputChange}
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center px-6 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
            >
              Add Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add;
