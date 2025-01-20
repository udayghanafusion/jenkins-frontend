export const LeaveService = {
    data: {
      leaves: [],
      leaveBalance: {
        sickLeave: 10,
        casualLeave: 10,
        floaterLeave: 4,
      },
    },
  
    getLeaves: () => {
      return new Promise((resolve) => {
        resolve(LeaveService.data.leaves);
      });
    },
  
    getLeaveBalance: () => {
      return LeaveService.data.leaveBalance;
    },
  
    addLeave: (newLeave) => {
      const leaves = LeaveService.data.leaves;
      const updatedLeave = { ...newLeave, id: leaves.length + 1 };
      LeaveService.data.leaves = [...leaves, updatedLeave];
      console.log("Leave added:", updatedLeave);
    },
  
    setLeaveBalance: (balance) => {
      LeaveService.data.leaveBalance = { ...balance };
      console.log("Leave balance updated:", balance);
    },
  
    updateLeaveStatus: (id, status) => {
      return new Promise((resolve) => {
        const updatedLeaves = LeaveService.data.leaves.map((leave) =>
          leave.id === id ? { ...leave, status } : leave
        );
        LeaveService.data.leaves = updatedLeaves;
        console.log("Leave status updated for ID:", id, "to", status);
        resolve({ ...updatedLeaves.find((leave) => leave.id === id), status });
      });
    },
  };
  


// export const LeaveService = {
//     // Store for leaves and leave balance
//     data: {
//       leaves: [], // Array to store leave requests
//       leaveBalance: {
//         sickLeave: 10,
//         casualLeave: 10,
//         floaterLeave: 4,
//       }, // Object to store leave balance
//     },
  
//     // Get all leaves
//     getLeaves: () => {
//       return LeaveService.data.leaves;
//     },
  
//     // Get leave balance
//     getLeaveBalance: () => {
//       return LeaveService.data.leaveBalance;
//     },
  
//     // Add a new leave
//     addLeave: (newLeave) => {
//       const leaves = LeaveService.data.leaves;
//       const updatedLeave = { ...newLeave, id: leaves.length + 1 }; // Add unique ID
//       LeaveService.data.leaves = [...leaves, updatedLeave];
//       console.log("Leave added:", updatedLeave);
//     },
  
//     // Update leave balance
//     setLeaveBalance: (balance) => {
//       LeaveService.data.leaveBalance = { ...balance };
//       console.log("Leave balance updated:", balance);
//     },
  
//     // Update leave status
//     updateLeaveStatus: (id, status) => {
//       const updatedLeaves = LeaveService.data.leaves.map((leave) =>
//         leave.id === id ? { ...leave, status } : leave
//       );
//       LeaveService.data.leaves = updatedLeaves;
//       console.log("Leave status updated for ID:", id, "to", status);
//     },
//   };
  