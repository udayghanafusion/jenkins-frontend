import React, { useEffect, useState } from "react";
import { useAuthStore } from "../../store/authStore";
import { useEmployeeStore } from "../../store/employeeStore";
import { User, Mail, Building2, Shield, Phone, Calendar, MapPin, Briefcase, Tag, IdCardIcon, UserCircle } from "lucide-react";

export default function EmployeeProfile() {
  const { user, isAuthenticated } = useAuthStore();
  const { employees, addEmployee, updateEmployee } = useEmployeeStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployeeDetails = async () => {
      if (!user?.employeeId) {
        setError("Employee ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const token = localStorage.getItem("authToken");
        const response = await fetch(`http://localhost:8083/api/employees/employee/${employeeId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch employee details");
        }

        const data = await response.json();
        setEmployee(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchEmployeeDetails();
    } else {
      setError("User is not authenticated.");
      setLoading(false);
    }
  }, [isAuthenticated, user]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">My Profile</h2>
      <div className="bg-white rounded-lg shadow-md p-6">
        {loading ? (
          <p>Loading employee details...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : employee ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DetailField icon={User} label="Full Name" value={employee.fullName} />
            <DetailField icon={Mail} label="Email" value={employee.email} />
            <DetailField icon={IdCardIcon} label="Employee Id" value={employee.employeeId} />
            <DetailField icon={UserCircle} label="Gender" value={employee.gender} />
            <DetailField icon={Phone} label="Phone Number" value={employee.phoneNumber} />
            <DetailField icon={Building2} label="Department" value={employee.department} />
            <DetailField icon={Shield} label="Role" value={employee.role} />
            <DetailField icon={Calendar} label="Date of Birth" value={employee.dateOfBirth} />
            <DetailField icon={MapPin} label="Address" value={employee.address} />
            <DetailField icon={Briefcase} label="Job Title" value={employee.jobTitle} />
            <DetailField icon={Tag} label="Date of Joining" value={employee.dateOfJoining} />
          </div>
        ) : (
          <p>No employee data available.</p>
        )}
      </div>
    </div>
  );
}

const DetailField = ({ icon: Icon, label, value }) => (
  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
    <Icon className="h-5 w-5 text-gray-500" />
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium">{value || "N/A"}</p>
    </div>
  </div>
);