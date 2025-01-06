import { create } from 'zustand';

export const useEmployeeStore = create((set) => ({
  employees: JSON.parse(localStorage.getItem('employees')) || [],

  // Method to add a new employee
  addEmployee: (employee) =>
    set((state) => {
      // Check if employee already exists based on employeeId
      const isDuplicate = state.employees.some(
        (emp) => emp.employeeId === employee.employeeId
      );
  
      if (isDuplicate) {
        console.log("Employee with this ID already exists.");
        return state; // Do not update state if it's a duplicate
      }
  
      const newEmployees = [...state.employees, { ...employee }];
  
      // Save the new employees list to localStorage
      localStorage.setItem("employees", JSON.stringify(newEmployees));
  
      return { employees: newEmployees };
    }),
  
  // Method to delete an employee by ID
  deleteEmployee: (id) =>
    set((state) => {
      const updatedEmployees = state.employees.filter((emp) => emp.id !== id);

      // Update localStorage
      localStorage.setItem('employees', JSON.stringify(updatedEmployees));

      return { employees: updatedEmployees };
    }),

  // Method to update an existing employee
  updateEmployee: (employeeId, updatedEmployee) =>
    set((state) => {
      const updatedEmployees = state.employees.map((emp) =>
        emp.employeeId === employeeId ? { ...emp, ...updatedEmployee } : emp
      );
      localStorage.setItem('employees', JSON.stringify(updatedEmployees));
      return { employees: updatedEmployees };
    }),
  
}));


// import { create } from 'zustand';

// export const useEmployeeStore = create((set) => ({
//   // Method to add a new employee or update existing employee by employeeId
//   addEmployee: (employee) =>
//     set((state) => {
//       const employeeId = employee.employeeId;
//       const existingEmployee = localStorage.getItem(employeeId);

//       // If employee already exists, update it
//       if (existingEmployee) {
//         console.log("Employee with this ID already exists.");
//         return state; // No need to add it again if it exists
//       }

//       // Store employee by employeeId in localStorage
//       localStorage.setItem(employeeId, JSON.stringify(employee));

//       return state; // No need to update the employees array, as each employee is stored separately
//     }),

//   // Method to fetch an employee by employeeId
//   getEmployeeById: (employeeId) => {
//     const employee = localStorage.getItem(employeeId);
//     console.log("employee:", employee)
//     return employee ? JSON.parse(employee) : null;
//   },

//   // Method to delete an employee by employeeId
//   deleteEmployee: (employeeId) =>
//     set((state) => {
//       localStorage.removeItem(employeeId); // Remove employee by employeeId
//       return state;
//     }),

//   // Method to update an existing employee by employeeId
//   updateEmployee: (employeeId, updatedEmployee) =>
//     set((state) => {
//       localStorage.setItem(employeeId, JSON.stringify(updatedEmployee)); // Update the employee by employeeId
//       return state;
//     }),
// }));
