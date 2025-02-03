const attendanceServiceLink = import.meta.env.VITE_ATTENDANCE_LEAVE_MANAGEMENT;

export const AttendanceService = {
  getAttendanceSummary: async (employeeId, startDate, endDate) => {
    const response = await fetch(
      `${attendanceServiceLink}/api/employee/attendance/summary/${employeeId}?startDate=${startDate}&endDate=${endDate}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch attendance summary.");
    }
    return response.json();
  },

  checkIn: async (employeeId) => {
    const response = await fetch(`${attendanceServiceLink}/api/employee/attendance/check-in?employeeId=${employeeId}`, {
      method: "POST",
    });
    if (!response.ok) {
      throw new Error("Failed to check in.");
    }
    return response.json();
  },

  checkOut: async (employeeId, workDescription) => {
    const response = await fetch(
      `${attendanceServiceLink}/api/employee/attendance/check-out?employeeId=${employeeId}&workDescription=${workDescription}`,
      {
        method: "POST",
      }
    );
    if (!response.ok) {
      throw new Error("Failed to check out.");
    }
    return response.json();
  },

  getAllAttendance: async (date) => {
    const response = await fetch(
      `${attendanceServiceLink}/api/hr/attendance?date=${date}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch all attendance records.");
    }
    return response.json();
  },

  getAllAttendanceSummary: async (startDate, endDate) => {
    const response = await fetch(
      `${attendanceServiceLink}/api/hr/attendance/summary?startDate=${startDate}&endDate=${endDate}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch all attendance summaries.");
    }
    return response.json();
  },
};
