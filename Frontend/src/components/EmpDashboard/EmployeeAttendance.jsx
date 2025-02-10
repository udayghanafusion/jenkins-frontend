import React, { useState, useEffect } from "react";
import { Clock } from "lucide-react";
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

export default function EmployeeAttendance() {
  const { user, isAuthenticated } = AuthService.getUserData();
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [todayRecord, setTodayRecord] = useState(null);
  const employeeId = user?.employeeId;

  useEffect(() => {
    if (!isAuthenticated) {
      console.error("User is not authenticated. Redirecting to login...");
      window.location.href = "/login";
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (employeeId) {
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
      const data = await AttendanceService.getAttendanceSummary(employeeId, startDate, endDate);
      const formattedRecords = data.attendanceRecords.map((record) => ({
        ...record,
        date: record.date.split("T")[0],
        checkIn: formatTime(record.checkInTime),
        checkOut: formatTime(record.checkOutTime),
        status: calculateStatus(record.checkInTime, record.checkOutTime),
      }));
      setAttendanceRecords(formattedRecords);
    } catch (error) {
      console.error("Error fetching attendance:", error.message);
      setAttendanceRecords([]);
    }
  };

  const fetchTodayAttendance = async () => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const data = await AttendanceService.getAttendanceSummary(employeeId, today, today);
      const todayRecord = data.attendanceRecords?.[0];

      if (todayRecord) {
        setTodayRecord({
          ...todayRecord,
          date: todayRecord.date.split("T")[0],
          checkIn: formatTime(todayRecord.checkInTime),
          checkOut: formatTime(todayRecord.checkOutTime),
          status: calculateStatus(todayRecord.checkInTime, todayRecord.checkOutTime),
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

  const handleCheckIn = async () => {
    if (isCheckedIn) return;
    try {
      const newRecord = await AttendanceService.checkIn(employeeId);
      setTodayRecord({
        ...newRecord,
        date: newRecord.date.split("T")[0],
        checkIn: formatTime(newRecord.checkInTime),
        status: "Logged In",
      });
      setIsCheckedIn(true);
    } catch (error) {
      console.error(error.message);
    }
  };

  const handleCheckOut = async () => {
    if (!isCheckedIn) return;
    try {
      const workDescription = "Completed tasks for the day";
      const updatedRecord = await AttendanceService.checkOut(employeeId, workDescription);
      setTodayRecord({
        ...updatedRecord,
        date: updatedRecord.date.split("T")[0],
        checkIn: formatTime(updatedRecord.checkInTime),
        checkOut: formatTime(updatedRecord.checkOutTime),
        status: calculateStatus(updatedRecord.checkInTime, updatedRecord.checkOutTime),
      });
      setIsCheckedIn(false);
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
        </table>
      </div>
    </div>
  );
}
//