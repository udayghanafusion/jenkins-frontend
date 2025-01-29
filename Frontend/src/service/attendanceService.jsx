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
};
