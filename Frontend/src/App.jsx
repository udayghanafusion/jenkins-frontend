import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import AdminSummary from "./components/Dashboard/AdminSummary";
import DepartmentList from "./components/Departments/DepartmentList";
import List from "./components/Employee/List";
import LeaveList from "./components/leaves/LeaveList";
import EmployeeProfile from "./components/EmpDashboard/EmployeeProfile";
import EmployeeLeaves from "./components/EmpDashboard/EmployeeLeaves";
import EmployeeAttendance from "./components/EmpDashboard/EmployeeAttendance";


function App() {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Navigate to="./login" />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/hr/dashboard" element={<AdminDashboard />}>
          <Route index element={<AdminSummary />}></Route>
          <Route path="/hr/dashboard/departments" element={<DepartmentList />}></Route>
          <Route path="/hr/dashboard/employees" element={<List />}></Route>
          <Route path="/hr/dashboard/leaves" element={<LeaveList />}></Route>
        </Route>
        <Route path="/employee/dashboard" element={<EmployeeDashboard />}>
          <Route index element={<EmployeeProfile />}></Route>
          <Route path="/employee/dashboard/leaves" element={<EmployeeLeaves />}></Route>
          <Route path="/employee/dashboard/attendance" element={<EmployeeAttendance />}></Route>
        </Route>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
