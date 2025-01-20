import React, { useEffect, useState } from "react";
import { LeaveService } from "../../service/leaveService";
import { Check, X } from "lucide-react";

export default function LeaveList() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch leave requests on component mount
  useEffect(() => {
    LeaveService.getLeaves()
      .then((data) => {
        setLeaves(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error fetching leave requests.");
        setLoading(false);
      });
  }, []);

  // Update leave status (approve/reject)
  const handleUpdateStatus = (leaveId, status) => {
    LeaveService.updateLeaveStatus(leaveId, status)
      .then((updatedLeave) => {
        setLeaves((prevLeaves) =>
          prevLeaves.map((leave) =>
            leave.id === leaveId ? { ...leave, status: updatedLeave.status } : leave
          )
        );
      })
      .catch(() => console.error("Error updating leave status."));
  };

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-600">{error}</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Leave Requests</h2>
      <div className="grid gap-4">
        {leaves.length > 0 ? (
          leaves.map((leave) => (
            <div key={leave.id} className="bg-white rounded-lg shadow-md p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold">{leave.employeeName}</h3>
                  <p className="text-gray-600">{leave.type}</p>
                  <p className="text-sm text-gray-500">
                    {leave.startDate} to {leave.endDate}
                  </p>
                  <p className="mt-2">{leave.reason}</p>
                </div>
                <div className="flex flex-col items-end">
                  <span
                    className={`px-2 py-1 rounded-full text-sm ${
                      leave.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : leave.status === "approved"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {leave.status}
                  </span>
                  {leave.status === "pending" && (
                    <div className="mt-2 flex space-x-2">
                      <button
                        onClick={() => handleUpdateStatus(leave.id, "approved")}
                        className="p-1 bg-green-100 text-green-600 rounded-full hover:bg-green-200"
                      >
                        <Check className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(leave.id, "rejected")}
                        className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  )}
                </div>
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


// import React, { useEffect, useState } from 'react';
// import { LeaveService } from '../../service/leaveService';
// import { Check, X } from 'lucide-react';
// import axios from 'axios';

// export default function LeaveList() {
//   const { setLeaves } = useLeaveStore();
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Fetch leave requests on component mount
//   useEffect(() => {
//     axios.get('http://localhost:8087/api/admin/leave/requests')
//       .then((response) => {
//         setLeaves(response.data); // Save leave requests to the store
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError('Error fetching leave requests.');
//         setLoading(false);
//       });
//   }, [setLeaves]);

//   // Update leave status (approve/reject)
//   const handleUpdateStatus = (leaveId, status) => {
//     axios.patch(`http://localhost:8087/api/admin/leave/update/${leaveId}`, { status })
//       .then((response) => {
//         setLeaves((prevLeaves) =>
//           prevLeaves.map((leave) =>
//             leave.id === leaveId ? { ...leave, status: response.data.status } : leave
//           )
//         );
//       })
//       .catch((error) => console.error('Error updating leave status:', error));
//   };

//   if (loading) {
//     return <div className="text-center">Loading...</div>;
//   }

//   if (error) {
//     return <div className="text-center text-red-600">{error}</div>;
//   }

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-6">Leave Requests</h2>
//       <div className="grid gap-4">
//         {leaves.length > 0 ? (
//           leaves.map((leave) => (
//             <div key={leave.id} className="bg-white rounded-lg shadow-md p-4">
//               <div className="flex justify-between items-start">
//                 <div>
//                   <h3 className="text-lg font-semibold">{leave.employeeName}</h3>
//                   <p className="text-gray-600">{leave.type}</p>
//                   <p className="text-sm text-gray-500">
//                     {leave.startDate} to {leave.endDate}
//                   </p>
//                   <p className="mt-2">{leave.reason}</p>
//                 </div>
//                 <div className="flex flex-col items-end">
//                   <span
//                     className={`px-2 py-1 rounded-full text-sm ${
//                       leave.status === 'pending'
//                         ? 'bg-yellow-100 text-yellow-800'
//                         : leave.status === 'approved'
//                         ? 'bg-green-100 text-green-800'
//                         : 'bg-red-100 text-red-800'
//                     }`}
//                   >
//                     {leave.status}
//                   </span>
//                   {leave.status === 'pending' && (
//                     <div className="mt-2 flex space-x-2">
//                       <button
//                         onClick={() => handleUpdateStatus(leave.id, 'approved')}
//                         className="p-1 bg-green-100 text-green-600 rounded-full hover:bg-green-200"
//                       >
//                         <Check className="h-5 w-5" />
//                       </button>
//                       <button
//                         onClick={() => handleUpdateStatus(leave.id, 'rejected')}
//                         className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200"
//                       >
//                         <X className="h-5 w-5" />
//                       </button>
//                     </div>
//                   )}
//                 </div>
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