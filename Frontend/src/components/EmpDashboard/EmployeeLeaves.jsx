import React, { useState, useEffect } from "react";
import { LeaveService } from "../../service/leaveService";
import { AuthService } from "../../service/authService";
import { Calendar } from "lucide-react";

export default function EmployeeLeaves() {
  const { user } = AuthService.getUserData(); // Fetch user from AuthService
  const [leaves, setLeaves] = useState([]); // State to hold user-specific leaves
  const [leaveBalance, setLeaveBalance] = useState({}); // State to hold leave balance
  const [showForm, setShowForm] = useState(false); // Toggle leave form visibility
  const [formData, setFormData] = useState({
    type: "",
    startDate: "",
    endDate: "",
    reason: "",
  });

  // Fetch leaves and leave balance on component mount
  useEffect(() => {
    if (user) {
      LeaveService.getLeaves()
        .then((userLeaves) => {
          const filteredLeaves = userLeaves.filter((leave) => leave.employeeId === user.id);
          const currentLeaveBalance = LeaveService.getLeaveBalance();
          // Only update state if data has changed
          setLeaves((prevLeaves) => (JSON.stringify(prevLeaves) !== JSON.stringify(filteredLeaves) ? filteredLeaves : prevLeaves));
          setLeaveBalance((prevBalance) =>
            JSON.stringify(prevBalance) !== JSON.stringify(currentLeaveBalance) ? currentLeaveBalance : prevBalance
          );
        })
        .catch(() => {
          console.error("Error fetching leaves.");
        });
    }
  }, [user]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (user) {
      const newLeave = {
        ...formData,
        employeeId: user.id,
        employeeName: user.name,
        status: "Pending", // Default status
      };

      LeaveService.addLeave(newLeave); // Add leave via service
      LeaveService.getLeaves().then((updatedLeaves) => {
        setLeaves(updatedLeaves.filter((leave) => leave.employeeId === user.id)); // Refresh leaves
      });
      setFormData({ type: "", startDate: "", endDate: "", reason: "" });
      setShowForm(false);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">My Leaves</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition duration-300"
        >
          Request Leave
        </button>
      </div>

      {/* Leave Balance Section */}
      <div className="mb-6 bg-white p-6 rounded-lg shadow-xl">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Leave Balance</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-blue-100 p-4 rounded-lg">
            <p className="text-sm text-blue-800">Sick Leave</p>
            <p className="text-2xl font-bold text-blue-600">{leaveBalance.sickLeave} days</p>
          </div>
          <div className="bg-green-100 p-4 rounded-lg">
            <p className="text-sm text-green-800">Casual Leave</p>
            <p className="text-2xl font-bold text-green-600">{leaveBalance.casualLeave} days</p>
          </div>
          <div className="bg-yellow-100 p-4 rounded-lg">
            <p className="text-sm text-yellow-800">Floater Leave</p>
            <p className="text-2xl font-bold text-yellow-600">{leaveBalance.floaterLeave} days</p>
          </div>
        </div>
      </div>

      {/* Leave Request Form */}
      {showForm && (
        <div className="mb-6 bg-white p-6 rounded-lg shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Leave Type</label>
              <select
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="">Select Type</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Casual Leave">Casual Leave</option>
                <option value="Floater Leave">Floater Leave</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Start Date</label>
                <input
                  type="date"
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">End Date</label>
                <input
                  type="date"
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Reason</label>
              <textarea
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                rows={3}
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg shadow-lg hover:shadow-xl transition duration-300"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Leave Requests Section */}
      <div className="grid gap-6">
        {leaves.length > 0 ? (
          leaves.map((leave) => (
            <div key={leave.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-gray-500" />
                    <span className="font-medium text-lg text-gray-800">{leave.type}</span>
                  </div>
                  <p className="text-sm mt-1">
                    <span className="font-semibold text-blue-600">{leave.startDate}</span>
                    {" to "}
                    <span className="font-semibold text-blue-600">{leave.endDate}</span>
                  </p>
                  <p className="mt-2 text-gray-600">{leave.reason}</p>
                </div>
                <span
                  className={`flex justify-center items-center px-4 py-1 rounded-full text-sm font-semibold tracking-wide shadow-md transition-transform transform hover:scale-105 ${
                    leave.status === "Pending"
                      ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900"
                      : leave.status === "Approved"
                      ? "bg-gradient-to-r from-green-400 to-green-500 text-green-900"
                      : "bg-gradient-to-r from-red-400 to-red-500 text-red-900"
                  }`}
                >
                  {leave.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-600">No leave requests found.</p>
        )}
      </div>
    </div>
  );
}


// import React, { useState, useEffect } from "react";
// import { LeaveService } from "../../service/leaveService";
// import { AuthService } from "../../service/authService"; 
// import { Calendar } from "lucide-react";

// export default function EmployeeLeaves() {
//   const { user } = AuthService.getUserData(); // Get user data from AuthService
//   const { leaves, addLeave, leaveBalance } = LeaveService(); // Get leave store methods
//   const [showForm, setShowForm] = useState(false);
//   const [formData, setFormData] = useState({
//     type: "",
//     startDate: "",
//     endDate: "",
//     reason: "",
//   });

//   // Filter leaves for the current user
//   const userLeaves = user ? leaves.filter((leave) => leave.employeeId === user.id) : [];

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (user) {
//       const newLeave = {
//         ...formData,
//         employeeId: user.id,
//         employeeName: user.name,
//         status: "Pending", // Default status
//       };

//       addLeave(newLeave); // Add the leave request to the store

//       setFormData({ type: "", startDate: "", endDate: "", reason: "" });
//       setShowForm(false);
//     }
//   };

//   useEffect(() => {
//     console.log("Leaves updated:", leaves);
//   }, [leaves]);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-3xl font-bold text-gray-800">My Leaves</h2>
//         <button
//           onClick={() => setShowForm(true)}
//           className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition duration-300"
//         >
//           Request Leave
//         </button>
//       </div>

//       {/* Leave Balance Section */}
//       <div className="mb-6 bg-white p-6 rounded-lg shadow-xl">
//         <h3 className="text-lg font-semibold text-gray-800 mb-4">Leave Balance</h3>
//         <div className="grid grid-cols-3 gap-4">
//           <div className="bg-blue-100 p-4 rounded-lg">
//             <p className="text-sm text-blue-800">Sick Leave</p>
//             <p className="text-2xl font-bold text-blue-600">{leaveBalance.sickLeave} days</p>
//           </div>
//           <div className="bg-green-100 p-4 rounded-lg">
//             <p className="text-sm text-green-800">Casual Leave</p>
//             <p className="text-2xl font-bold text-green-600">{leaveBalance.casualLeave} days</p>
//           </div>
//           <div className="bg-yellow-100 p-4 rounded-lg">
//             <p className="text-sm text-yellow-800">Floater Leave</p>
//             <p className="text-2xl font-bold text-yellow-600">{leaveBalance.floaterLeave} days</p>
//           </div>
//         </div>
//       </div>

//       {/* Leave Request Form */}
//       {showForm && (
//         <div className="mb-6 bg-white p-6 rounded-lg shadow-xl">
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Leave Type</label>
//               <select
//                 required
//                 className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
//                 value={formData.type}
//                 onChange={(e) => setFormData({ ...formData, type: e.target.value })}
//               >
//                 <option value="">Select Type</option>
//                 <option value="Sick Leave">Sick Leave</option>
//                 <option value="Casual Leave">Casual Leave</option>
//                 <option value="Floater Leave">Floater Leave</option>
//               </select>
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Start Date</label>
//                 <input
//                   type="date"
//                   required
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
//                   value={formData.startDate}
//                   onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">End Date</label>
//                 <input
//                   type="date"
//                   required
//                   className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
//                   value={formData.endDate}
//                   onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700">Reason</label>
//               <textarea
//                 required
//                 className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
//                 rows={3}
//                 value={formData.reason}
//                 onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
//               />
//             </div>

//             <div className="flex justify-end space-x-3">
//               <button
//                 type="button"
//                 onClick={() => setShowForm(false)}
//                 className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg shadow-lg hover:shadow-xl transition duration-300"
//               >
//                 Submit Request
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Leave Requests Section */}
//       <div className="grid gap-6">
//         {userLeaves.length > 0 ? (
//           userLeaves.map((leave) => (
//             <div key={leave.id} className="bg-white rounded-lg shadow-lg p-6">
//               <div className="flex justify-between">
//                 <div>
//                   <div className="flex items-center space-x-2">
//                     <Calendar className="h-5 w-5 text-gray-500" />
//                     <span className="font-medium text-lg text-gray-800">{leave.type}</span>
//                   </div>
//                   <p className="text-sm mt-1">
//                     <span className="font-semibold text-blue-600">{leave.startDate}</span>
//                     {" to "}
//                     <span className="font-semibold text-blue-600">{leave.endDate}</span>
//                   </p>
//                   <p className="mt-2 text-gray-600">{leave.reason}</p>
//                 </div>
//                 <span
//                   className={`flex justify-center items-center px-4 py-1 rounded-full text-sm font-semibold tracking-wide shadow-md transition-transform transform hover:scale-105 ${
//                     leave.status === "Pending"
//                       ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900"
//                       : leave.status === "Approved"
//                       ? "bg-gradient-to-r from-green-400 to-green-500 text-green-900"
//                       : "bg-gradient-to-r from-red-400 to-red-500 text-red-900"
//                   }`}
//                 >
//                   {leave.status}
//                 </span>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-gray-600">No leave requests found.</p>
//         )}
//       </div>
//     </div>
//   );
// }