import React, { useState, useEffect } from "react";
import { AttendanceService } from "../../service/attendanceService";
import { AuthService } from "../../service/authService";

const formatTime = (timeString) => {
  if (!timeString) return "--:--";
  try {
    return timeString.split("T")[1]?.split(".")[0]?.slice(0, 5) || "--:--";
  } catch (error) {
    console.error("Error formatting time:", error.message);
    return "--:--";
  }
};

const calculateStatus = (checkInTime, checkOutTime) => {
  if (!checkInTime || !checkOutTime) return "Pending";
  const checkIn = new Date(checkInTime);
  const checkOut = new Date(checkOutTime);
  const hoursWorked = (checkOut - checkIn) / (1000 * 60 * 60);
  if (hoursWorked >= 9) return "Present";
  if (hoursWorked > 4 && hoursWorked < 6) return "Half-Day";
  return "Absent";
};

const calculateWorkingHours = (checkInTime, checkOutTime) => {
  if (!checkInTime || !checkOutTime) return "--";
  const checkIn = new Date(checkInTime);
  const checkOut = new Date(checkOutTime);
  const diff = (checkOut - checkIn) / (1000 * 60); // Convert ms to minutes
  const hours = Math.floor(diff / 60);
  const minutes = Math.floor(diff % 60);
  return `${hours}h ${minutes}m`;
};

export default function EmployeeAttendance() {
  const { user, isAuthenticated } = AuthService.getUserData();
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [workDescription, setWorkDescription] = useState("");
  const employeeId = user?.employeeId;
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    if (!isAuthenticated) {
      console.error("User is not authenticated. Redirecting to login...");
      window.location.href = "/login";
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (employeeId) {
      fetchAttendance();
    }
  }, [employeeId]);

  const fetchAttendance = async () => {
    try {
      const data = await AttendanceService.getEmployeeById(employeeId);
      const records = Array.isArray(data) ? data : [data];

      const formattedRecords = records.map((record) => ({
        ...record,
        date: record.date?.split("T")[0] || "--",
        checkIn: formatTime(record.checkInTime),
        checkOut: formatTime(record.checkOutTime),
        workingHours: calculateWorkingHours(record.checkInTime, record.checkOutTime),
        workDescription: record.workDescription || "--",
        status: calculateStatus(record.checkInTime, record.checkOutTime),
      }));

      setAttendanceRecords(formattedRecords);

      // Find today's record
      const todayRecord = formattedRecords.find((rec) => rec.date === today);

      // Set isCheckedIn based on today's record
      setIsCheckedIn(todayRecord?.checkIn !== "--:--" && todayRecord?.checkOut === "--:--");
    } catch (error) {
      console.error("Error fetching attendance:", error.message);
      setAttendanceRecords([]);
    }
  };

  const handleCheckIn = async () => {
    if (isCheckedIn) return;
    try {
      // Call the check-in API
      await AttendanceService.checkIn(employeeId);

      // Fetch the latest attendance records from the server
      await fetchAttendance();

      // Set isCheckedIn to true
      setIsCheckedIn(true);
    } catch (error) {
      console.error(error.message);
    }
  };

  const handleCheckOut = async () => {
    if (!isCheckedIn) return;
    try {
      // Call the check-out API
      await AttendanceService.checkOut(employeeId, workDescription);

      // Clear the work description
      setWorkDescription("");

      // Fetch the latest attendance records from the server
      await fetchAttendance();

      // Set isCheckedIn to false
      setIsCheckedIn(false);
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Attendance</h2>
        <button
          onClick={isCheckedIn ? handleCheckOut : handleCheckIn}
          className={`px-5 py-2 text-white font-semibold rounded-lg shadow-md ${
            isCheckedIn ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"
          }`}
          disabled={!isCheckedIn && attendanceRecords.some((rec) => rec.date === today && rec.checkOut !== "--:--")}
        >
          {isCheckedIn ? "Check Out" : "Check In"}
        </button>
      </div>
      {isCheckedIn && (
        <div className="mb-4">
          <textarea
            className="w-full p-2 border rounded"
            placeholder="Enter work description..."
            value={workDescription}
            onChange={(e) => setWorkDescription(e.target.value)}
          ></textarea>
        </div>
      )}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Check In</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Check Out</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Working Hours</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Work Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRecords.map((record, index) => (
              <tr key={index} className="border-t">
                <td className="px-6 py-4">{record.date}</td>
                <td className="px-6 py-4">{record.checkIn}</td>
                <td className="px-6 py-4">{record.checkOut}</td>
                <td className="px-6 py-4">{record.workingHours}</td>
                <td className="px-6 py-4">{record.workDescription}</td>
                <td className="px-6 py-4">{record.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
