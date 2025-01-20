const userManagementLink = import.meta.env.VITE_USER_MANAGEMENT;

export const EmployeeService = {

  fetchEmployeesFromDatabase: async () => {
    try {
      // Assuming JWT token is stored in localStorage
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('No authorization token found');
        return;
      }

      // Fetch employees from the existing endpoint with authorization token
      const response = await fetch(`${userManagementLink}/api/hr/getAllemployees`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch employees, Response Status: ${response.status}`);
      }

      const employeesFromDb = await response.json();
      const existingEmployees = EmployeeService.getEmployees();

      // Merge employees: Only add employees that don't already exist in localStorage
      const employeesToSave = [
        ...existingEmployees,
        ...employeesFromDb.filter(emp => !existingEmployees.some(existingEmp => existingEmp.employeeId === emp.employeeId)),
      ];

      // Save the merged employees list to localStorage
      localStorage.setItem('employees', JSON.stringify(employeesToSave));
      // console.log('Employees fetched from database and saved to localStorage:', employeesToSave);

      // Calculate the last employee ID by finding the maximum employeeId
      const lastEmployeeId = Math.max(...employeesFromDb.map(emp => emp.employeeId), 1000); // Default to 1000 if no employees
      // console.log('Last employee ID calculated from the data:', lastEmployeeId);

    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  },

  // Fetch all employees from localStorage
  getEmployees: () => {
    const employees = localStorage.getItem("employees");
    return employees ? JSON.parse(employees) : [];
  },

  // Add a new employee to the list and save to localStorage
  addEmployee: (employee) => {
    const employees = EmployeeService.getEmployees();

    // Check for duplicate employee based on employeeId
    const isDuplicate = employees.some(
      (emp) => emp.employeeId === employee.employeeId
    );
    if (isDuplicate) {
      console.log("Employee with this ID already exists.");
      return;
    }

    // Generate a new unique `id` for the employee
    const lastId = employees.length
      ? Math.max(...employees.map((emp) => emp.id || 1))
      : 1;
    const newId = lastId + 1;

    // Add the new employee
    const updatedEmployees = [...employees, { ...employee, id: newId }];

    // Save the updated list of employees to localStorage
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    console.log("Employee added:", { ...employee, id: newId });
  },

  // Add missing `id` to existing employees in localStorage
  addMissingIds: () => {
    const employees = EmployeeService.getEmployees();
    const updatedEmployees = employees.map((emp, index) => ({
      ...emp,
      id: emp.id || index + 1, // Add an `id` if missing
    }));

    // Save the updated employees back to localStorage
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    console.log("Updated employees with missing ids:", updatedEmployees);
  },

  // Delete an employee by employeeId and update localStorage
  deleteEmployee: (employeeId) => {
    const employees = EmployeeService.getEmployees();
    const updatedEmployees = employees.filter(
      (emp) => emp.employeeId !== employeeId
    );

    // Update localStorage with the new list
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    console.log(`Employee with ID ${employeeId} deleted.`);
  },

  // Update an existing employee by employeeId and save changes to localStorage
  updateEmployee: (employeeId, updatedEmployee) => {
    const employees = EmployeeService.getEmployees();
    const updatedEmployees = employees.map((emp) =>
      emp.employeeId === employeeId ? { ...emp, ...updatedEmployee } : emp
    );

    // Update localStorage
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    console.log(`Employee with ID ${employeeId} updated.`);
  },

  // Fetch a single employee by employeeId from localStorage
  getEmployeeById: (employeeId) => {
    const employees = EmployeeService.getEmployees();
    return employees.find((emp) => emp.employeeId === employeeId) || null;
  },

  // Fetch the total number of employees
  getTotalEmployees: () => {
    const employees = EmployeeService.getEmployees();
    return employees.length;
  },

  // Get the last employee ID from the list
  getLastEmployeeId: () => {
    const employees = EmployeeService.getEmployees();
    if (employees.length === 0) return 1001;

    // Find the maximum employeeId
    const lastId = Math.max(...employees.map((emp) => emp.employeeId));
    return lastId;
  },
};
