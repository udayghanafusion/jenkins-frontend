import React, { useEffect, useState } from "react";
import axios from "axios";

const Attendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (selectedDate) {
      fetchAttendance(selectedDate);
    }
  }, [selectedDate]);

  const fetchAttendance = async (date) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/hr/attendance`, {
        params: { date },
      });
      setAttendanceData(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch attendance. Please check the date and try again.");
    }
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)", padding: "20px", borderRadius: "8px", backgroundColor: "#fff" }}>
        <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>Attendance Management</h1>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "20px" }}>
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px", flex: "1" }}
          />
          <button
            onClick={() => fetchAttendance(selectedDate)}
            style={{ padding: "10px 20px", backgroundColor: "#007BFF", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
          >
            Fetch Attendance
          </button>
        </div>
        {error && <p style={{ color: "red", marginBottom: "20px" }}>{error}</p>}
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f9f9f9", textAlign: "left" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Employee ID</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Check-In Time</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Check-Out Time</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Work Description</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Working Hours</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Date</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceData.length > 0 ? (
              attendanceData.map((record, index) => (
                <tr key={index} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{record.employeeId}</td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{new Date(record.checkInTime).toLocaleString()}</td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{new Date(record.checkOutTime).toLocaleString()}</td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{record.workDescription}</td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{record.workingHours.toFixed(2)}</td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{new Date(record.date).toLocaleDateString()}</td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{record.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "10px" }}>No attendance records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;

