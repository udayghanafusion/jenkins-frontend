
import React, { useState } from 'react';

export default function EditEmployee({ employee, onClose, onSave }) {
  const [editedEmployee, setEditedEmployee] = useState(employee);

  const handleUpdateEmployee = (e) => {
    setEditedEmployee({
      ...editedEmployee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSave(editedEmployee);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h3 className="text-xl font-semibold mb-4">Edit Employee</h3>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={editedEmployee.name}
              onChange={handleUpdateEmployee}
              className="w-full p-2 border rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={editedEmployee.email}
              onChange={handleUpdateEmployee}
              className="w-full p-2 border rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Department</label>
            <input
              type="text"
              name="department"
              value={editedEmployee.department}
              onChange={handleUpdateEmployee}
              className="w-full p-2 border rounded-md"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              Save
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}



// import React, { useState, useEffect } from 'react';
// import { Search, UserPlus, UserCog, ChevronLeft, ChevronRight } from 'lucide-react';
// import { EmployeeForm } from './EmployeeForm'
// import { EmployeeList } from './EmployeeList';
// import { ViewEmployee } from './ViewEmployee';

// function Employee() {
//   const [employees, setEmployees] = useState([]);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [isFormOpen, setIsFormOpen] = useState(false);
//   const [selectedRole, setSelectedRole] = useState('employee');
//   const [viewingEmployee, setViewingEmployee] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   useEffect(() => {
//     // Simulate API call to fetch employees
//     const fetchEmployees = async () => {
//       try {
//         const response = await fetch('http://localhost:8086/api/hr/getAllemployees');
//         const text = await response.text(); // Get raw text
//         console.log('Response Text:', text); // Log the response text for debugging
        
//         const data = JSON.parse(text);
//         setEmployees(data);
//       } catch (error) {
//         console.error('Error fetching employees:', error);
//       }
//     };

//     fetchEmployees();
//   }, []);

//   const handleAddEmployee = async (formData) => {
//     try {
//       const endpoint = selectedRole === 'employee' ? 'http://localhost:8086/api/hr/register/employee' : 'http://localhost:8086/api/hr/register/hr';
//       const response = await fetch(endpoint, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });

//       if (response.ok) {
//         const newEmployee = await response.json();
//         setEmployees([...employees, newEmployee]);
//         setIsFormOpen(false);
//       } else {
//         console.error('Error adding employee:', response.statusText);
//       }
//     } catch (error) {
//       console.error('Error adding employee:', error);
//     }
//   };

//   const handleEdit = (employee) => {
//     console.log('Edit employee:', employee);
//   };

//   const handleDelete = async (employee) => {
//     if (window.confirm('Are you sure you want to delete this employee?')) {
//       try {
//         const response = await fetch(`/api/employees/${employee.id}`, {
//           method: 'DELETE',
//         });

//         if (response.ok) {
//           setEmployees(employees.filter((e) => e.id !== employee.id));
//         } else {
//           console.error('Error deleting employee:', response.statusText);
//         }
//       } catch (error) {
//         console.error('Error deleting employee:', error);
//       }
//     }
//   };

//   const filteredEmployees = employees.filter(
//     (employee) =>
//       employee.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       employee.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       employee.department.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   // Pagination calculations
//   const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const paginatedEmployees = filteredEmployees.slice(
//     startIndex,
//     startIndex + itemsPerPage
//   );

//   const handlePageChange = (page) => {
//     setCurrentPage(page);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-7xl mx-auto">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900">Employee Management</h1>
//         </div>

//         <div className="bg-white rounded-lg shadow-md p-6">
//           <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0">
//             <div className="relative w-full sm:w-96">
//               <input
//                 type="text"
//                 placeholder="Search employees..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//               <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
//             </div>

//             <div className="flex space-x-4">
//               <button
//                 onClick={() => {
//                   setSelectedRole('employee');
//                   setIsFormOpen(true);
//                 }}
//                 className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//               >
//                 <UserPlus size={20} className="mr-2" />
//                 Add Employee
//               </button>
//               <button
//                 onClick={() => {
//                   setSelectedRole('hr');
//                   setIsFormOpen(true);
//                 }}
//                 className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
//               >
//                 <UserCog size={20} className="mr-2" />
//                 Add HR
//               </button>
//             </div>
//           </div>

//           <EmployeeList
//             employees={paginatedEmployees}
//             onView={setViewingEmployee}
//             onEdit={handleEdit}
//             onDelete={handleDelete}
//           />

//           {/* Pagination */}
//           {totalPages > 1 && (
//             <div className="mt-6 flex justify-between items-center">
//               <div className="text-sm text-gray-700">
//                 Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredEmployees.length)} of{' '}
//                 {filteredEmployees.length} results
//               </div>
//               <div className="flex space-x-2">
//                 <button
//                   onClick={() => handlePageChange(currentPage - 1)}
//                   disabled={currentPage === 1}
//                   className="px-3 py-1 border rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <ChevronLeft size={20} />
//                 </button>
//                 {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
//                   <button
//                     key={page}
//                     onClick={() => handlePageChange(page)}
//                     className={`px-3 py-1 border rounded-md ${
//                       currentPage === page ? 'bg-blue-600 text-white' : 'hover:bg-gray-50'
//                     }`}
//                   >
//                     {page}
//                   </button>
//                 ))}
//                 <button
//                   onClick={() => handlePageChange(currentPage + 1)}
//                   disabled={currentPage === totalPages}
//                   className="px-3 py-1 border rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <ChevronRight size={20} />
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       <EmployeeForm
//         isOpen={isFormOpen}
//         onClose={() => setIsFormOpen(false)}
//         role={selectedRole}
//         onSubmit={handleAddEmployee}
//       />

//       <ViewEmployee
//         employee={viewingEmployee}
//         onClose={() => setViewingEmployee(null)}
//       />
//     </div>
//   );
// }

// export default Employee;
