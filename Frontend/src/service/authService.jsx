// authService.jsx

export const AuthService = {

    getUser: () => {
      const user = localStorage.getItem("user");
      if (user) {
        const parsedUser = JSON.parse(user);
        // console.log("Retrieved user:", parsedUser);  // For debugging
        return parsedUser;
      }
      return null;
    },
  
    // Fetch token from local storage
    getToken: () => {
      return localStorage.getItem("token");
    },
  
    // Check if user is authenticated
    isAuthenticated: () => {
      return !!localStorage.getItem("token");
    },
  
    // Save user and token to local storage
    setUser: (userData) => {
      const { token, employeeId, ...user } = userData;
      localStorage.setItem("user", JSON.stringify({ ...user, employeeId }));
      localStorage.setItem("token", token);
      console.log("User set:", { ...user, employeeId });
    },
  
    // Remove user and token from local storage
    logout: () => {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      console.log("User logged out.");
    },
  
    // Load user and token from local storage
    loadUserFromLocalStorage: () => {
      const user = localStorage.getItem("user");
      const token = localStorage.getItem("token");
      if (user && token) {
        console.log("Loaded user from localStorage:", JSON.parse(user));
        return { user: JSON.parse(user), token };
      }
      return null;
    },
  
    // Save user data to local storage
    saveUserToLocalStorage: (user) => {
      localStorage.setItem("user", JSON.stringify(user));
    },

     // New method to get user data and authentication status
  getUserData: () => {
    const user = AuthService.getUser();  // Use existing getUser method
    const isAuthenticated = !!user;  // Check if user exists
    return { user, isAuthenticated };
  },
  };
  