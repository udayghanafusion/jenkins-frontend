import React, { useState, useEffect } from "react";
import { Clock } from "lucide-react";
import { AttendanceService } from "../../service/attendanceService";
import { AuthService } from "../../service/authService";

// Utility function to format time (HH:mm)
const formatTime = (timeString) => {
  if (!timeString) return "--:--";
  try {
    return timeString.split("T")[1]?.split(".")[0]?.slice(0, 5) || "--:--";
  } catch (error) {
    console.error("Error formatting time:", error.message);
    return "--:--";
  }
};

// Calculate attendance status based on working hours
const calculateStatus = (checkInTime, checkOutTime) => {
  if (!checkInTime || !checkOutTime) return "Pending";

  const checkIn = new Date(checkInTime);
  const checkOut = new Date(checkOutTime);
  const hoursWorked = (checkOut - checkIn) / (1000 * 60 * 60); // Difference in hours

  if (hoursWorked >= 9) return "Present";
  if (hoursWorked > 4 && hoursWorked < 6) return "Half-Day";
  return "Absent";
};

export default function EmployeeAttendance() {
  const { user, isAuthenticated } = AuthService.getUserData();
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [todayRecord, setTodayRecord] = useState(null);

  // const user = AuthService.getUser();
  const employeeId = user?.employeeId;

  useEffect(() => {
      if (!isAuthenticated) {
        console.error("User is not authenticated. Redirecting to login...");
        window.location.href = "/login"; // Redirect to login page
      }
    }, [isAuthenticated]);

  // Fetch attendance records when the component mounts or when selectedMonth/employeeId changes
  useEffect(() => {
    if (employeeId) {
      console.log("Fetching attendance records...");
      fetchAttendanceSummary(); 
      fetchTodayAttendance(); 
    }
  }, [selectedMonth, employeeId]);

  const fetchAttendanceSummary = async () => {
    try {
      const startDate = `${selectedMonth}-01`;
      const endDate = new Date(new Date(selectedMonth).getFullYear(), new Date(selectedMonth).getMonth() + 1, 0)
        .toISOString()
        .slice(0, 10);
  
      console.log("Fetching records from:", startDate, "to", endDate);
      const data = await AttendanceService.getAttendanceSummary(employeeId, startDate, endDate); 
      console.log("Fetched data:", data);  
      
      const attendanceRecords = data?.attendanceRecords || [];
      console.log("Attendance Records:", attendanceRecords);  
      
      const formattedRecords = attendanceRecords.map((record) => ({
        ...record,
        date: record.date?.split("T")[0] || "",
        checkIn: formatTime(record.checkInTime),
        checkOut: formatTime(record.checkOutTime),
        status: record.checkOutTime
          ? calculateStatus(record.checkInTime, record.checkOutTime)
          : "Pending",
      }));
  
      console.log("Formatted records:", formattedRecords);
      setAttendanceRecords(formattedRecords);
    } catch (error) {
      console.error("Error fetching attendance:", error.message);
      setAttendanceRecords([]); // Ensure fallback to empty array
    }
  };
  
  

  // Fetch today's attendance status from the backend
  const fetchTodayAttendance = async () => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const data = await AttendanceService.getAttendanceSummary(employeeId, today, today);
      const todayRecord = data.attendanceRecords?.[0];

      if (todayRecord) {
        setTodayRecord({
          ...todayRecord,
          date: todayRecord.date?.split("T")[0] || "",
          checkIn: formatTime(todayRecord.checkInTime),
          checkOut: formatTime(todayRecord.checkOutTime),
          status: todayRecord.checkOutTime
            ? calculateStatus(todayRecord.checkInTime, todayRecord.checkOutTime)
            : "Pending",
        });
        setIsCheckedIn(!!todayRecord.checkInTime && !todayRecord.checkOutTime);
      } else {
        setTodayRecord(null);
        setIsCheckedIn(false);
      }
    } catch (error) {
      console.error("Error fetching today's attendance:", error.message);
    }
  };

  // Handle check-in action
  const handleCheckIn = async () => {
    if (isCheckedIn) {
      return; // Prevent multiple check-ins
    }

    try {
      const newRecord = await AttendanceService.checkIn(employeeId);
      newRecord.date = newRecord.date.split("T")[0]; // Format the date
      newRecord.checkIn = formatTime(newRecord.checkInTime); // Format check-in time
      newRecord.status = "Logged In";

      setAttendanceRecords((prev) => [...prev, newRecord]);
      setTodayRecord(newRecord);
      setIsCheckedIn(true);

      // Refetch today's attendance to ensure the state is up-to-date
      // fetchTodayAttendance();
    } catch (error) {
      console.error(error.message);
    }
  };

  // Handle check-out action
  const handleCheckOut = async () => {
    if (!isCheckedIn) {
      return; // Prevent check-out if not checked in
    }

    try {
      const workDescription = "Completed tasks for the day";
      const updatedRecord = await AttendanceService.checkOut(employeeId, workDescription);
      updatedRecord.date = updatedRecord.date.split("T")[0];
      updatedRecord.checkIn = formatTime(updatedRecord.checkInTime);
      updatedRecord.checkOut = formatTime(updatedRecord.checkOutTime);
      updatedRecord.status = calculateStatus(updatedRecord.checkInTime, updatedRecord.checkOutTime);

      setAttendanceRecords((prev) =>
        prev.map((record) => (record.date === updatedRecord.date ? updatedRecord : record))
      );
      setTodayRecord(updatedRecord);
      setIsCheckedIn(false);

      // Refetch today's attendance to ensure the state is up-to-date
      // fetchTodayAttendance();
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Attendance</h2>
        <div className="flex space-x-3">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="rounded-md border-gray-300 shadow-sm px-4 py-2"
          />
          <button
            onClick={isCheckedIn ? handleCheckOut : handleCheckIn}
            className={`px-5 py-2 text-white font-semibold rounded-lg shadow-md ${
              isCheckedIn ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {isCheckedIn ? "Check Out" : "Check In"}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Check In</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Check Out</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {attendanceRecords.map((record) => (
              <tr key={record.date} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 whitespace-nowrap">{record.date}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span>{record.checkIn || "--:--"}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span>{record.checkOut || "--:--"}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      record.status === "Present"
                        ? "bg-green-100 text-green-800"
                        : record.status === "Half-Day"
                        ? "bg-yellow-100 text-yellow-800"
                        : record.status === "Pending"
                        ? "bg-gray-100 text-gray-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {record.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
