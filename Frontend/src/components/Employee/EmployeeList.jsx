import React, { useState, useEffect } from "react";
import { Pencil, Trash2, Eye, Search, UserPlus } from "lucide-react";
import EmployeeForm from "./EmployeeForm";
import EditEmployee from "./EditEmployee";
import ViewEmployee from "./ViewEmployee";
import { getRequest, postRequest } from "../../pages/api";
import { EmployeeService } from "../../service/employeeService";

export default function EmployeeList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState({ visible: false, role: null });
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [currentPage, setCurrentPage] = useState("1");
  const itemsPerPage = 10;

  const userManagementLink = import.meta.env.VITE_USER_MANAGEMENT

  useEffect(() => {
    EmployeeService.fetchEmployeesFromDatabase();
  }, []);


  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const data = await getRequest("/hr/getAllemployees");
      const employeesWithRoles = data.map(emp => ({
        ...emp,
        role: emp.role || "EMPLOYEE"
      }));
      setEmployees(employeesWithRoles);
    } catch (error) {
      console.error("Error fetching employees:", error.message);
    }
  };
  
  
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
  };

  const handleViewClick = (employee) => {
    setViewingEmployee(employee);
  };

  const handleDeleteEmployee = async (id) => {
    try {
      await postRequest(`/hr/delete/employees/${id}`, {});
      setEmployees(employees.filter((emp) => emp.id !== id));
    } catch (error) {
      console.error("Error deleting employee:", error.message);
    }
  };

  const handleAddClick = async (role, endpoint) => {
    setShowModal({ visible: true, role });
  };

  const handleUpdateEmployee = (updatedEmployee) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === updatedEmployee.id ? updatedEmployee : emp
      )
    );
    setEditingEmployee(null);
  };

  return (
    <div className="p-6 overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Employees</h2>
        <div className="flex">
          <button
            onClick={() =>
              handleAddClick(
                "EMPLOYEE",
                `${userManagementLink}/api/hr/register/employee`
              )
            }
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 ml-2"
          >
            <UserPlus className="h-5 w-5" />
            <span>Add Employee</span>
          </button>
          <button
            onClick={() =>
              handleAddClick(
                "HR",
                `${userManagementLink}/api/hr/register/hr`
              )
            }
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 ml-2"
          >
            <UserPlus className="h-5 w-5" />
            <span>Add HR</span>
          </button>
        </div>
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                S.No
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Full Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Employee ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Department
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedEmployees.map((employee, index) => (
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

      {showModal.visible && (
        <EmployeeForm
          role={showModal.role}
          onClose={() => setShowModal({ visible: false, role: null })}
          onEmployeeAdded={fetchEmployees}
        />
      )}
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
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex justify-between items-center">
          <div className="text-sm text-gray-700">
            Showing {startIndex + 1} to{" "}
            {Math.min(startIndex + itemsPerPage, filteredEmployees.length)} of{" "}
            {filteredEmployees.length} results
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 border rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              &lt;
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-1 border rounded-md ${
                  currentPage === page ? "bg-blue-600 text-white" : "hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              &gt;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
