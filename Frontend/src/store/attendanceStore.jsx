import { create } from 'zustand';

export const useAttendanceStore = create((set, get) => ({
  attendance: [
    {
      id: 1,
      employeeId: 2,
      date: '2024-03-20',
      checkIn: '09:00',
      checkOut: '17:00',
      status: 'present',
    },
    {
      id: 2,
      employeeId: 2,
      date: '2024-03-19',
      checkIn: '09:15',
      checkOut: '17:30',
      status: 'present',
    },
  ],
  addAttendance: (attendance) =>
    set((state) => ({
      attendance: [
        ...state.attendance,
        { ...attendance, id: state.attendance.length + 1 },
      ],
    })),
  updateAttendance: (id, updatedAttendance) =>
    set((state) => ({
      attendance: state.attendance.map((record) =>
        record.id === id ? { ...record, ...updatedAttendance } : record
      ),
    })),
  getEmployeeAttendance: (employeeId) =>
    get().attendance.filter((record) => record.employeeId === employeeId),
}));
