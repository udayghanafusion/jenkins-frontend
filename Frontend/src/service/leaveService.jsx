import axios from "axios";
import { AuthService } from "./authService";

const leaveManagementLink = import.meta.env.VITE_ATTENDANCE_LEAVE_MANAGEMENT;
const token = (localStorage.getItem("token"));

export const LeaveService = {
  // Employee-specific methods
  employee: {
    async getLeaves() {
      const { user } = AuthService.getUserData();  // Retrieve user data
      const employeeId = user.employeeId; // Use employeeId
      const response = await axios.get(`${leaveManagementLink}/api/employee/leaves/${employeeId}`   
      );
    
      return response.data;
    },

    async getLeaveBalance(year = new Date().getFullYear()) {
      const { user } = AuthService.getUserData();  // Retrieve user data
      const employeeId = user.employeeId; // Use employeeId
      const response = await axios.get(`${leaveManagementLink}/api/employee/leave-balances/${employeeId}?year=${year}`,   
      );
      return response.data;
    },

    async applyLeave(leaveData) {
      const response = await axios.post(`${leaveManagementLink}/api/employee/leave/apply`, leaveData,
        
      );
      return response.data;
    },
  },

  // HR-specific methods
  hr: {
    async getAllLeaves() {
      const response = await axios.get(`${leaveManagementLink}/api/hr/leaves`);
      return response.data;
    },

    async processLeaveRequest(leaveId,{status, remarks}) {
      const response = await axios.put(`${leaveManagementLink}/api/hr/leave/${leaveId}?status=${status}&remarks=${encodeURIComponent(remarks)}`);
      return response.data;
    },

    async getLeaveBalances(year = new Date().getFullYear()) {
      const response = await axios.get(`${leaveManagementLink}/api/hr/leave-balances?year=${year}`);
      return response.data;
    },
  },
};


// import axios from "axios";
// import { AuthService } from "./authService";

// const leaveManagementLink = import.meta.env.VITE_ATTENDANCE_LEAVE_MANAGEMENT

// export const LeaveService = {
//     data: {
//       leaves: [],
//       leaveBalance: {
//         sickLeave: 10,
//         casualLeave: 10,
//         floaterLeave: 4,
//       },
//     },

//    async getLeaves() {
//     const response = await axios.get(`${leaveManagementLink}/api/employee/leave/history/${AuthService.getUserData().user.id}`);
//     return response.data;
//   },
//   async getLeaveBalance() {
//     const response = await axios.get(`${leaveManagementLink}/api/employee/leave/balance/${AuthService.getUserData().user.id}`);
//     return response.data;
//   },
//   async addLeave(leaveData) {
//     const response = await axios.post(`${leaveManagementLink}/api/employee/leave/apply`, leaveData);
//     return response.data;
//   },
// };



// export const LeaveService = {
//     data: {
//       leaves: [],
//       leaveBalance: {
//         sickLeave: 10,
//         casualLeave: 10,
//         floaterLeave: 4,
//       },
//     },
  
//     getLeaves: () => {
//       return new Promise((resolve) => {
//         resolve(LeaveService.data.leaves);
//       });
//     },
  
//     getLeaveBalance: () => {
//       return LeaveService.data.leaveBalance;
//     },
  
//     addLeave: (newLeave) => {
//       const leaves = LeaveService.data.leaves;
//       const updatedLeave = { ...newLeave, id: leaves.length + 1 };
//       LeaveService.data.leaves = [...leaves, updatedLeave];
//       console.log("Leave added:", updatedLeave);
//     },
  
//     setLeaveBalance: (balance) => {
//       LeaveService.data.leaveBalance = { ...balance };
//       console.log("Leave balance updated:", balance);
//     },
  
//     updateLeaveStatus: (id, status) => {
//       return new Promise((resolve) => {
//         const updatedLeaves = LeaveService.data.leaves.map((leave) =>
//           leave.id === id ? { ...leave, status } : leave
//         );
//         LeaveService.data.leaves = updatedLeaves;
//         console.log("Leave status updated for ID:", id, "to", status);
//         resolve({ ...updatedLeaves.find((leave) => leave.id === id), status });
//       });
//     },
//   };
  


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
  