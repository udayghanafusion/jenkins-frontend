import React, { useState, useEffect } from 'react';
import { Pencil, Trash2, Eye, Search, UserPlus } from 'lucide-react';
import Add from './Add';
import EditEmployee from './EditEmployee';
import ViewEmployee from './ViewEmployee';
import axios from 'axios'

export default function List() {
  const [searchTerm, setSearchTerm] = useState('');
  const [employees, setEmployees] = useState([]); 
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);

  const token = localStorage.getItem('token'); 

  // Fetch all employees from the backend
  useEffect(() => {
    fetch('http://localhost:8086/api/hr/getAllemployees', {
      headers: { Authorization: `Bearer ${token}` },
    }) 
      .then((response) => response.json())
      .then((data) => setEmployees(data))
      .catch((error) => console.error('Error fetching employees:', error));
  }, []);

  
  const filteredEmployees = employees.filter((emp) =>
    emp.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
  };

  const handleViewClick = (employee) => {
    setViewingEmployee(employee);
  };

  // const handleDeleteEmployee = (id) => {
  //   fetch(`http://localhost:8080/hr/delete/employees/${id}`, {
  //     method: 'DELETE',
  //   })
  //     .then((response) => response.json())
  //     .then(() => {
  //       setEmployees(employees.filter((emp) => emp.id !== id)); // Remove employee from list
  //     })
  //     .catch((error) => console.error('Error deleting employee:', error));
  // };

  // const handleUpdateEmployee = (updatedEmployee) => {
  //   fetch(`http://localhost:8080/hr/update/employees/${updatedEmployee.id}`, {
  //     method: 'PUT',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify(updatedEmployee),
  //   })
  //     .then((response) => response.json())
  //     .then((data) => {
  //       setEmployees(
  //         employees.map((emp) => (emp.id === updatedEmployee.id ? data : emp))
  //       );
  //       setEditingEmployee(null); // Close editing modal
  //     })
  //     .catch((error) => console.error('Error updating employee:', error));
  // };

  return (
    <div className="p-6 overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Employees</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          <UserPlus className="h-5 w-5" />
          <span>Add Employee</span>
        </button>
      </div>

      <div className="mb-4 relative overflow-hidden">
  <input
    type="text"
    placeholder="Search employees..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="w-full p-2 pl-12 border rounded-md"
  />
  <Search className="h-5 w-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
</div>


      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">S.No</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Full Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredEmployees.map((employee, index) => (
              <tr key={employee.id}>
                <td className="px-6 py-4 whitespace-nowrap">{index + 1}</td>
                <td className="px-6 py-4 whitespace-nowrap">{employee.fullName}</td>
                <td className="px-6 py-4 whitespace-nowrap">{employee.employeeId}</td>
                <td className="px-6 py-4 whitespace-nowrap">{employee.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">{employee.department}</td>
                <td className="px-6 py-4 whitespace-nowrap">{employee.status}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex space-x-2">
                    <button
                      className="text-blue-600 hover:text-blue-800"
                      onClick={() => handleViewClick(employee)}
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                    <button
                      className="text-yellow-600 hover:text-yellow-800"
                      onClick={() => handleEditClick(employee)}
                    >
                      <Pencil className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteEmployee(employee.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <Add onClose={() => setShowModal(false)} />}
      {editingEmployee && (
        <EditEmployee
          employee={editingEmployee}
          onUpdate={handleUpdateEmployee}
          onClose={() => setEditingEmployee(null)}
        />
      )}
      {viewingEmployee && (
        <ViewEmployee
          employee={viewingEmployee}
          onClose={() => setViewingEmployee(null)}
        />
      )}
    </div>
  );
}
