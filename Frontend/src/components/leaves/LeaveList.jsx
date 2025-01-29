import React, { useEffect, useState } from "react";
import { LeaveService } from "../../service/leaveService";
import { EmployeeService } from "../../service/employeeService";
import { Check, X } from "lucide-react";

// Modal Component to show Leave Balance details
function LeaveBalanceModal({ isOpen, leaveBalance, onClose }) {
  if (!isOpen || !leaveBalance) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-1/3">
        <h3 className="text-2xl font-semibold mb-4 text-gray-700">
          Leave Balance for {leaveBalance.leaveType}
        </h3>
        <div className="mb-4">
          <p><strong className="text-gray-800">Employee ID:</strong> {leaveBalance.employeeId}</p>
          <p><strong className="text-gray-800">Total Leaves:</strong> {leaveBalance.totalLeaves}</p>
          <p><strong className="text-gray-800">Used Leaves:</strong> {leaveBalance.usedLeaves}</p>
          <p><strong className="text-gray-800">Remaining Leaves:</strong> {leaveBalance.remainingLeaves}</p>
          <p><strong className="text-gray-800">Year:</strong> {leaveBalance.year}</p>
        </div>
        <button
          onClick={onClose}
          className="mt-4 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default function LeaveList() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [leaveBalances, setLeaveBalances] = useState([]);
  const [selectedLeaveBalance, setSelectedLeaveBalance] = useState(null);
  const [year, setYear] = useState(new Date().getFullYear());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('');
  const [employeeIdFilter, setEmployeeIdFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    const fetchLeavesAndEmployees = async () => {
      try {
        const leaveData = await LeaveService.hr.getAllLeaves();
        const employeeData = await EmployeeService.getEmployees();
        const employeeMap = employeeData.reduce((map, emp) => {
          map[emp.employeeId.toString()] = emp.fullName;
          return map;
        }, {});

        const enrichedLeaves = leaveData.map((leave) => {
          const employeeName = employeeMap[leave.employeeId.toString()] || "Unknown";
          return {
            ...leave,
            employeeName,
          };
        });

        setLeaves(enrichedLeaves);
        setLoading(false);
      } catch (err) {
        setError("Error fetching leave or employee data.");
        setLoading(false);
      }
    };

    const fetchLeaveBalances = async () => {
      try {
        const balances = await LeaveService.hr.getLeaveBalances(year);
        setLeaveBalances(balances);
      } catch (err) {
        setError("Error fetching leave balances.");
        setLoading(false);
      }
    };

    fetchLeavesAndEmployees();
    fetchLeaveBalances();
  }, [year]);

  const handleUpdateStatus = (leaveId, status) => {
    const requestBody = {
      status: status.toUpperCase(),
      remarks: status === "APPROVED" ? "Approved by HR" : "Rejected by HR",
    };

    LeaveService.hr.processLeaveRequest(leaveId, requestBody)
      .then((updatedLeave) => {
        setLeaves((prevLeaves) =>
          prevLeaves.map((leave) =>
            leave.id === leaveId ? { ...leave, status: updatedLeave.status } : leave
          )
        );
      })
      .catch(() => console.error("Error updating leave status."));
  };

  const handleShowLeaveBalance = (employeeId) => {
    const balance = leaveBalances.find(
      (balance) => balance.employeeId === employeeId
    );
    setSelectedLeaveBalance(balance || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLeaveBalance(null);
  };

  // Filtered and paginated leaves
  const filteredLeaves = leaves.filter((leave) => {
    const statusMatch = statusFilter ? leave.status === statusFilter : true;
    const employeeMatch = employeeIdFilter ? leave.employeeId === employeeIdFilter : true;
    return statusMatch && employeeMatch;
  });

  // Pagination logic
  const indexOfLastLeave = currentPage * itemsPerPage;
  const indexOfFirstLeave = indexOfLastLeave - itemsPerPage;
  const currentLeaves = filteredLeaves.slice(indexOfFirstLeave, indexOfLastLeave);

  const totalPages = Math.ceil(filteredLeaves.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-600">{error}</div>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Filters */}
      <div className="mb-6 flex items-center space-x-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
        {/* <input
          type="text"
          placeholder="Filter by Employee ID"
          value={employeeIdFilter}
          onChange={(e) => setEmployeeIdFilter(e.target.value)}
          className="p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        /> */}
      </div>

      {/* Leave Requests Section */}
      <h3 className="text-3xl font-semibold text-gray-800 mb-6">Leave Requests</h3>
      {/* <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"> */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2">
        {currentLeaves.length > 0 ? (
          currentLeaves.map((leave) => (
            <div key={leave.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-2xl transition-all">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{leave.employeeName}</h3>
                  <h4 className="text-sm text-gray-600">Employee Id: {leave.employeeId}</h4>
                  <p className="text-gray-600 mt-2">Leave Type: {leave.leaveType}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {leave.startDate} to {leave.endDate}
                  </p>
                  <p className="mt-4 text-gray-700">{leave.reason}</p>
                </div>
                <div className="flex flex-col items-end">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      leave.status === "PENDING"
                        ? "bg-yellow-200 text-yellow-700"
                        : leave.status === "APPROVED"
                        ? "bg-green-200 text-green-700"
                        : "bg-red-200 text-red-700"
                    }`}
                  >
                    {leave.status}
                  </span>
                  {leave.status === "PENDING" && (
                    <div className="mt-4 flex space-x-4">
                      <button
                        onClick={() => handleUpdateStatus(leave.id, "APPROVED")}
                        className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200"
                      >
                        <Check className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(leave.id, "REJECTED")}
                        className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  )}
                  <button
                    onClick={() => handleShowLeaveBalance(leave.employeeId)}
                    className="mt-4 p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200"
                  >
                    Show Leave Balance
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-600">No leave requests found.</p>
        )}
      </div>

      {/* Pagination */}
      <div className="mt-6 flex justify-center items-center space-x-4">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 disabled:opacity-50"
        >
          Prev
        </button>
        <span className="text-xl font-semibold">{currentPage}</span>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* Leave Balance Modal */}
      <LeaveBalanceModal
        isOpen={isModalOpen}
        leaveBalance={selectedLeaveBalance}
        onClose={handleCloseModal}
      />
    </div>
  );
}


// import React, { useEffect, useState } from "react";
// import { LeaveService } from "../../service/leaveService";
// import { EmployeeService } from "../../service/employeeService";
// import { Check, X } from "lucide-react";

// // Modal Component to show Leave Balance details
// function LeaveBalanceModal({ isOpen, leaveBalance, onClose }) {
//   if (!isOpen || !leaveBalance) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
//       <div className="bg-white p-6 rounded-lg shadow-lg w-1/3">
//         <h3 className="text-2xl font-semibold mb-4">
//           Leave Balance for {leaveBalance.leaveType}
//         </h3>
//         <div className="mb-4">
//           <p><strong>Employee ID:</strong> {leaveBalance.employeeId}</p>
//           <p><strong>Total Leaves:</strong> {leaveBalance.totalLeaves}</p>
//           <p><strong>Used Leaves:</strong> {leaveBalance.usedLeaves}</p>
//           <p><strong>Remaining Leaves:</strong> {leaveBalance.remainingLeaves}</p>
//           <p><strong>Year:</strong> {leaveBalance.year}</p>
//         </div>
//         <button
//           onClick={onClose}
//           className="mt-4 p-2 bg-red-500 text-white rounded hover:bg-red-600"
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// }

// export default function LeaveList() {
//   const [leaves, setLeaves] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [leaveBalances, setLeaveBalances] = useState([]);
//   const [selectedLeaveBalance, setSelectedLeaveBalance] = useState(null);
//   const [year, setYear] = useState(new Date().getFullYear());
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [statusFilter, setStatusFilter] = useState(''); // Filter by status (approved, pending, rejected)
//   const [employeeIdFilter, setEmployeeIdFilter] = useState(''); // Filter by employee ID
//   const [currentPage, setCurrentPage] = useState(1); // Pagination state
//   const itemsPerPage = 5; // Items per page

//   useEffect(() => {
//     const fetchLeavesAndEmployees = async () => {
//       try {
//         const leaveData = await LeaveService.hr.getAllLeaves();
//         const employeeData = await EmployeeService.getEmployees();

//         const employeeMap = employeeData.reduce((map, emp) => {
//           map[emp.employeeId.toString()] = emp.fullName;
//           return map;
//         }, {});

//         const enrichedLeaves = leaveData.map((leave) => {
//           const employeeName = employeeMap[leave.employeeId.toString()] || "Unknown";
//           return {
//             ...leave,
//             employeeName,
//           };
//         });

//         setLeaves(enrichedLeaves);
//         setLoading(false);
//       } catch (err) {
//         setError("Error fetching leave or employee data.");
//         setLoading(false);
//       }
//     };

//     const fetchLeaveBalances = async () => {
//       try {
//         const balances = await LeaveService.hr.getLeaveBalances(year);
//         setLeaveBalances(balances);
//       } catch (err) {
//         setError("Error fetching leave balances.");
//         setLoading(false);
//       }
//     };

//     fetchLeavesAndEmployees();
//     fetchLeaveBalances();
//   }, [year]);

//   const handleUpdateStatus = (leaveId, status) => {
//     const requestBody = {
//       status: status.toUpperCase(),
//       remarks: status === "APPROVED" ? "Approved by HR" : "Rejected by HR",
//     };

//     LeaveService.hr.processLeaveRequest(leaveId, requestBody)
//       .then((updatedLeave) => {
//         setLeaves((prevLeaves) =>
//           prevLeaves.map((leave) =>
//             leave.id === leaveId ? { ...leave, status: updatedLeave.status } : leave
//           )
//         );
//       })
//       .catch(() => console.error("Error updating leave status."));
//   };

//   const handleShowLeaveBalance = (employeeId) => {
//     const balance = leaveBalances.find(
//       (balance) => balance.employeeId === employeeId
//     );
//     setSelectedLeaveBalance(balance || null);
//     setIsModalOpen(true);
//   };

//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setSelectedLeaveBalance(null);
//   };

//   // Filtered and paginated leaves
//   const filteredLeaves = leaves.filter((leave) => {
//     const statusMatch = statusFilter ? leave.status === statusFilter : true;
//     const employeeMatch = employeeIdFilter ? leave.employeeId === employeeIdFilter : true;
//     return statusMatch && employeeMatch;
//   });

//   // Pagination logic
//   const indexOfLastLeave = currentPage * itemsPerPage;
//   const indexOfFirstLeave = indexOfLastLeave - itemsPerPage;
//   const currentLeaves = filteredLeaves.slice(indexOfFirstLeave, indexOfLastLeave);

//   const totalPages = Math.ceil(filteredLeaves.length / itemsPerPage);

//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   if (loading) {
//     return <div className="text-center">Loading...</div>;
//   }

//   if (error) {
//     return <div className="text-center text-red-600">{error}</div>;
//   }

//   return (
//     <div className="p-6">
//       {/* Filters */}
//       <div className="mb-4">
//         <select
//           value={statusFilter}
//           onChange={(e) => setStatusFilter(e.target.value)}
//           className="p-2 border rounded"
//         >
//           <option value="">All Status</option>
//           <option value="PENDING">Pending</option>
//           <option value="APPROVED">Approved</option>
//           <option value="REJECTED">Rejected</option>
//         </select>
//         <input
//           type="text"
//           placeholder="Filter by Employee ID"
//           value={employeeIdFilter}
//           onChange={(e) => setEmployeeIdFilter(e.target.value)}
//           className="p-2 border rounded ml-4"
//         />
//       </div>

//       {/* Leave Requests Section */}
//       <h3 className="text-2xl font-bold mb-6">Leave Requests</h3>
//       <div className="grid gap-4">
//         {currentLeaves.length > 0 ? (
//           currentLeaves.map((leave) => (
//             <div key={leave.id} className="bg-white rounded-lg shadow-md p-4">
//               <div className="flex justify-between items-start">
//                 <div>
//                   <h3 className="text-lg font-semibold">Name: {leave.employeeName}</h3>
//                   <h3 className="text-lg font-semibold">Employee Id: {leave.employeeId}</h3>
//                   <p className="text-gray-600">Leave Type: {leave.leaveType}</p>
//                   <p className="text-sm text-gray-500">
//                     {leave.startDate} to {leave.endDate}
//                   </p>
//                   <p className="mt-2">{leave.reason}</p>
//                 </div>
//                 <div className="flex flex-col items-end">
//                   <span
//                     className={`px-2 py-1 rounded-full text-sm ${leave.status === "PENDING"
//                       ? "bg-yellow-100 text-yellow-800"
//                       : leave.status === "APPROVED"
//                       ? "bg-green-100 text-green-800"
//                       : "bg-red-100 text-red-800"
//                     }`}
//                   >
//                     {leave.status}
//                   </span>
//                   {leave.status === "PENDING" && (
//                     <div className="mt-2 flex space-x-2">
//                       <button
//                         onClick={() => handleUpdateStatus(leave.id, "APPROVED")}
//                         className="p-1 bg-green-100 text-green-600 rounded-full hover:bg-green-200"
//                       >
//                         <Check className="h-5 w-5" />
//                       </button>
//                       <button
//                         onClick={() => handleUpdateStatus(leave.id, "REJECTED")}
//                         className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200"
//                       >
//                         <X className="h-5 w-5" />
//                       </button>
//                     </div>
//                   )}
//                   <button
//                     onClick={() => handleShowLeaveBalance(leave.employeeId)}
//                     className="mt-2 p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200"
//                   >
//                     Show Leave Balance
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-gray-600">No leave requests found.</p>
//         )}
//       </div>

//       {/* Pagination */}
//       <div className="mt-4 flex justify-center">
//         <button
//           onClick={() => handlePageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//           className="px-4 py-2 bg-gray-300 rounded-l"
//         >
//           Prev
//         </button>
//         <span className="px-4 py-2">{currentPage}</span>
//         <button
//           onClick={() => handlePageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           className="px-4 py-2 bg-gray-300 rounded-r"
//         >
//           Next
//         </button>
//       </div>

//       {/* Leave Balance Modal */}
//       <LeaveBalanceModal
//         isOpen={isModalOpen}
//         leaveBalance={selectedLeaveBalance}
//         onClose={handleCloseModal}
//       />
//     </div>
//   );
// }



// import React, { useEffect, useState } from "react";
// import { LeaveService } from "../../service/leaveService";
// import { EmployeeService } from "../../service/employeeService";
// import { Check, X } from "lucide-react";

// // Modal Component to show Leave Balance details
// function LeaveBalanceModal({ isOpen, leaveBalance, onClose }) {
//   if (!isOpen || !leaveBalance) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
//       <div className="bg-white p-6 rounded-lg shadow-lg w-1/3">
//         <h3 className="text-2xl font-semibold mb-4">
//           Leave Balance for {leaveBalance.leaveType}
//         </h3>
//         <div className="mb-4">
//           <p><strong>Employee ID:</strong> {leaveBalance.employeeId}</p>
//           <p><strong>Total Leaves:</strong> {leaveBalance.totalLeaves}</p>
//           <p><strong>Used Leaves:</strong> {leaveBalance.usedLeaves}</p>
//           <p><strong>Remaining Leaves:</strong> {leaveBalance.remainingLeaves}</p>
//           <p><strong>Year:</strong> {leaveBalance.year}</p>
//         </div>
//         <button
//           onClick={onClose}
//           className="mt-4 p-2 bg-red-500 text-white rounded hover:bg-red-600"
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// }

// export default function LeaveList() {
//   const [leaves, setLeaves] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [leaveBalances, setLeaveBalances] = useState([]); // Store leave balances
//   const [selectedLeaveBalance, setSelectedLeaveBalance] = useState(null); // Store selected leave balance
//   const [year, setYear] = useState(new Date().getFullYear()); // For fetching leave balances by year
//   const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility

//   useEffect(() => {
//     const fetchLeavesAndEmployees = async () => {
//       try {
//         // Fetch leave data
//         const leaveData = await LeaveService.hr.getAllLeaves();
//         console.log("Leave Data:", leaveData);

//         // Fetch employee data
//         const employeeData = await EmployeeService.getEmployees();
//         console.log("Employee Data:", employeeData);

//         // Map employee data to create an employee map
//         const employeeMap = employeeData.reduce((map, emp) => {
//           map[emp.employeeId.toString()] = emp.fullName; // Ensure the employeeId is a string
//           return map;
//         }, {});

//         // Enrich the leave data with employee names
//         const enrichedLeaves = leaveData.map((leave) => {
//           const employeeName = employeeMap[leave.employeeId.toString()] || "Unknown";
//           return {
//             ...leave,
//             employeeName,
//           };
//         });

//         setLeaves(enrichedLeaves);
//         setLoading(false);
//       } catch (err) {
//         console.error("Error fetching data:", err); // Log the specific error
//         setError("Error fetching leave or employee data.");
//         setLoading(false);
//       }
//     };

//     const fetchLeaveBalances = async () => {
//       try {
//         // Fetch leave balances
//         const balances = await LeaveService.hr.getLeaveBalances(year);
//         console.log("Leave Balances:", balances);
//         setLeaveBalances(balances);
//       } catch (err) {
//         console.error("Error fetching leave balances:", err);
//         setError("Error fetching leave balances.");
//         setLoading(false);
//       }
//     };

//     fetchLeavesAndEmployees();
//     fetchLeaveBalances();
//   }, [year]);

//    const handleUpdateStatus = (leaveId, status) => {
//      const requestBody = {
//        status: status.toUpperCase(),
//        remarks: status === "APPROVED" ? "Approved by HR" : "Rejected by HR",
//      };

//     LeaveService.hr.processLeaveRequest(leaveId, requestBody)
//        .then((updatedLeave) => {
//          setLeaves((prevLeaves) =>
//            prevLeaves.map((leave) =>
//              leave.id === leaveId ? { ...leave, status: updatedLeave.status } : leave
//            )
//          );
//        })
//        .catch(() => console.error("Error updating leave status.", error));
//    };

//   const handleShowLeaveBalance = (employeeId) => {
//     // Find the leave balance for the selected employee
//     const balance = leaveBalances.find(
//       (balance) => balance.employeeId === employeeId
//     );
//     setSelectedLeaveBalance(balance || null); // If not found, set as null
//     setIsModalOpen(true); // Open the modal
//   };

//   const handleCloseModal = () => {
//     setIsModalOpen(false); // Close the modal
//     setSelectedLeaveBalance(null); // Clear selected balance
//   };

//   if (loading) {
//     return <div className="text-center">Loading...</div>;
//   }

//   if (error) {
//     return <div className="text-center text-red-600">{error}</div>;
//   }

//   return (
//     <div className="p-6">
//       {/* Leave Requests Section */}
//       <h3 className="text-2xl font-bold mb-6 col-span-2">Leave Requests</h3>
//       <div className="grid gap-4">
//         {leaves.length > 0 ? (
//           leaves.map((leave) => (
//             <div key={leave.id} className="bg-white rounded-lg shadow-md p-4">
//               <div className="flex justify-between items-start">
//                 <div>
//                   <h3 className="text-lg font-semibold">Name: {leave.employeeName}</h3>
//                   <h3 className="text-lg font-semibold">Employee Id: {leave.employeeId}</h3>
//                   <p className="text-gray-600">Leave Type: {leave.leaveType}</p>
//                   <p className="text-sm text-gray-500">
//                     {leave.startDate} to {leave.endDate}
//                   </p>
//                   <p className="mt-2">{leave.reason}</p>
//                 </div>
//                 <div className="flex flex-col items-end">
//                   <span
//                     className={`px-2 py-1 rounded-full text-sm ${
//                       leave.status === "PENDING"
//                         ? "bg-yellow-100 text-yellow-800"
//                         : leave.status === "APPROVED"
//                         ? "bg-green-100 text-green-800"
//                         : "bg-red-100 text-red-800"
//                     }`}
//                   >
//                     {leave.status}
//                   </span>
//                   {leave.status === "PENDING" && (
//                     <div className="mt-2 flex space-x-2">
//                       <button
//                       onClick={() => handleUpdateStatus(leave.id, "APPROVED")}
//                         className="p-1 bg-green-100 text-green-600 rounded-full hover:bg-green-200"
//                       >
//                         <Check className="h-5 w-5" />
//                       </button>
//                       <button
//                       onClick={() => handleUpdateStatus(leave.id, "REJECTED")}
//                         className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200"
//                       >
//                         <X className="h-5 w-5" />
//                       </button>
//                     </div>
//                   )}
//                   {/* Show Leave Balance Button */}
//                   <button
//                     onClick={() => handleShowLeaveBalance(leave.employeeId)}
//                     className="mt-2 p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200"
//                   >
//                     Show Leave Balance
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-gray-600">No leave requests found.</p>
//         )}
//       </div>

//       {/* Leave Balance Modal */}
//       <LeaveBalanceModal
//         isOpen={isModalOpen}
//         leaveBalance={selectedLeaveBalance}
//         onClose={handleCloseModal}
//       />
//     </div>
//   );
// }





