import { create } from 'zustand';

// Store definition
const useLeaveStore = create((set) => ({
  leaves: [],  // Store to keep track of all leaves
  leaveBalance: {
    sickLeave: 10,
    casualLeave: 10,
    floaterLeave: 4,
  }, // Store for leave balance

  // Function to add leave
  addLeave: (newLeave) => set((state) => {
    return { leaves: [...state.leaves, newLeave] };
  }),

  // Function to update leave balance
  setLeaveBalance: (balance) => set(() => ({
    leaveBalance: balance
  })),

  // Function to update the status of a leave
  updateLeaveStatus: (id, status) => set((state) => {
    const updatedLeaves = state.leaves.map((leave) =>
      leave.id === id ? { ...leave, status } : leave
    );
    return { leaves: updatedLeaves };
  })
}));

export { useLeaveStore };


// import { create } from 'zustand';

// export const useLeaveStore = create((set) => ({
//   leaves: [
//     // {
//     //   id: 1,
//     //   employeeId: 2,
//     //   employeeName: 'John Doe',
//     //   type: 'Sick Leave',
//     //   startDate: '2024-03-20',
//     //   endDate: '2024-03-22',
//     //   reason: 'Medical appointment',
//     //   status: 'pending',
//     // },
//   ],
//   addLeave: (leave) =>
//     set((state) => ({
//       leaves: [
//         ...state.leaves,
//         { ...leave, id: state.leaves.length + 1 },
//       ],
//     })),
//   updateLeaveStatus: (id, status) =>
//     set((state) => ({
//       leaves: state.leaves.map((leave) =>
//         leave.id === id ? { ...leave, status } : leave
//       ),
//     })),
// }));
