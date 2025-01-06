import React, { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useAttendanceStore } from '../../store/attendanceStore';
import { Clock } from 'lucide-react';

export default function EmployeeAttendance() {
  const user = useAuthStore((state) => state.user);
  const { attendance, addAttendance, updateAttendance } = useAttendanceStore();
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));

  const userAttendance = attendance.filter(
    (record) => 
      record.employeeId === user?.id && 
      record.date.startsWith(selectedMonth)
  );

  const handleCheckIn = () => {
    if (user) {
      const today = new Date().toISOString().slice(0, 10);
      const now = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
      
      addAttendance({
        employeeId: user.id,
        date: today,
        checkIn: now,
        checkOut: null,
        status: 'present',
      });
    }
  };

  const handleCheckOut = () => {
    if (user) {
      const today = new Date().toISOString().slice(0, 10);
      const now = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
      
      const todayRecord = userAttendance.find(record => record.date === today);
      if (todayRecord) {
        updateAttendance(todayRecord.id, { checkOut: now });
      }
    }
  };

  const canCheckIn = !userAttendance.some(
    record => record.date === new Date().toISOString().slice(0, 10)
  );

  const canCheckOut = userAttendance.some(
    record => 
      record.date === new Date().toISOString().slice(0, 10) && 
      !record.checkOut
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Attendance</h2>
        <div className="flex space-x-3">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="rounded-md border-gray-300 shadow-sm"
          />
          {canCheckIn && (
            <button
              onClick={handleCheckIn}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              Check In
            </button>
          )}
          {canCheckOut && (
            <button
              onClick={handleCheckOut}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Check Out
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Check In</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Check Out</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {userAttendance.map((record) => (
              <tr key={record.id}>
                <td className="px-6 py-4 whitespace-nowrap">{record.date}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span>{record.checkIn}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {record.checkOut && (
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span>{record.checkOut}</span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded-full text-sm ${
                      record.status === 'present'
                        ? 'bg-green-100 text-green-800'
                        : record.status === 'absent'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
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
