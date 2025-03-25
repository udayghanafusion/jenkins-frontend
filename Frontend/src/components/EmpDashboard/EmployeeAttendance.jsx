import React, { useState, useEffect } from "react";
import { AttendanceService } from "../../service/attendanceService";
import { AuthService } from "../../service/authService";

const formatTime = (timeString) => {
  if (!timeString) return "--:--";
  try {
    const time = timeString.split("T")[1]?.split(".")[0]?.slice(0, 5) || "--:--";
    const [hours, minutes] = time.split(":");
    const formattedHours = ((hours % 12) || 12).toString().padStart(2, '0');
    const period = hours >= 12 ? 'PM' : 'AM';
    return `${formattedHours}:${minutes} ${period}`;
  } catch (error) {
    console.error("Error formatting time:", error.message);
    return "--:--";
  }
};

const calculateWorkingHours = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return "--:--";
  const checkInTime = new Date(checkIn).getTime();
  const checkOutTime = new Date(checkOut).getTime();
  const diff = checkOutTime - checkInTime;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
};

const EmployeeAttendance = () => {
  const { user, isAuthenticated } = AuthService.getUserData();
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [timer, setTimer] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [checkInTimestamp, setCheckInTimestamp] = useState(null);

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

  useEffect(() => {
    const storedCheckInTimestamp = sessionStorage.getItem("checkInTimestamp");
    if (storedCheckInTimestamp) {
      setCheckInTimestamp(Number(storedCheckInTimestamp));
      setIsCheckedIn(true);
    }
  }, []);

  useEffect(() => {
    let interval;
    if (isCheckedIn && checkInTimestamp) {
      interval = setInterval(() => {
        setTimer(Math.floor((Date.now() - checkInTimestamp) / 1000));
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isCheckedIn, checkInTimestamp]);

  const fetchAttendance = async () => {
    try {
      const data = await AttendanceService.getEmployeeById(employeeId);
      const records = Array.isArray(data) ? data : [data];
      setAttendanceRecords(records);

      const todayRecord = records.find((rec) => rec.date.split("T")[0] === today);
      if (todayRecord?.checkIn && !todayRecord?.checkOut) {
        setIsCheckedIn(true);
        const checkInTime = new Date(todayRecord.checkIn).getTime();
        setCheckInTimestamp(checkInTime);
        sessionStorage.setItem("checkInTimestamp", checkInTime);
      }
    } catch (error) {
      console.error("Error fetching attendance:", error.message);
    }
  };

  const handleCheckIn = async () => {
    if (isCheckedIn) return;
    try {
      await AttendanceService.checkIn(employeeId);
      const checkInTime = Date.now();
      setCheckInTimestamp(checkInTime);
      sessionStorage.setItem("checkInTimestamp", checkInTime);
      setTimeout(fetchAttendance, 500);
      setIsCheckedIn(true);
    } catch (error) {
      console.error(error.message);
    }
  };

  const handleCheckOutClick = () => {
    setShowPopup(true); // Show confirmation popup
  };

  const handleConfirmCheckout = async () => {
    if (!isCheckedIn) return;

    try {
      await AttendanceService.checkOut(employeeId); // Call checkout without work description
      setTimeout(fetchAttendance, 500);
      setIsCheckedIn(false);
      setShowPopup(false);
      sessionStorage.removeItem("checkInTimestamp");
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Attendance</h2>
        <div className="relative">
          <button
            onClick={isCheckedIn ? handleCheckOutClick : handleCheckIn}
            className={`px-5 py-2 text-white font-semibold rounded-lg shadow-md ${
              isCheckedIn ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {isCheckedIn
              ? `Clock Out (${Math.floor(timer / 3600)}h ${Math.floor((timer % 3600) / 60)}m ${timer % 60}s)`
              : "Clock In"}
          </button>
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
          <div className="bg-white shadow-lg rounded-lg p-10 w-96 text-center">
            <p className="text-lg text-gray-700 font-semibold">
              Are you sure you want to check out?
            </p>
            <div className="flex justify-center gap-6 mt-6">
              <button
                className="bg-red-500 text-white px-6 py-2 rounded-lg"
                onClick={handleConfirmCheckout} // Proceed with checkout
              >
                Yes
              </button>
              <button className="bg-gray-300 px-6 py-2 rounded-lg" onClick={() => setShowPopup(false)}>
                No
              </button>
            </div>
          </div>
        </div>
      )}

      <table className="min-w-full bg-white shadow-md rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Clock In</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Clock Out</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Working Hours</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
          </tr>
        </thead>
        <tbody>
          {attendanceRecords.map((record, index) => (
            <tr key={index} className="border-t">
              <td className="px-6 py-4">{record.date.split("T")[0]}</td>
              <td className="px-6 py-4">{formatTime(record.checkIn)}</td>
              <td className="px-6 py-4">{formatTime(record.checkOut)}</td>
              <td className="px-6 py-4">{calculateWorkingHours(record.checkIn, record.checkOut)}</td>
              <td className="px-6 py-4">{record.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeAttendance;