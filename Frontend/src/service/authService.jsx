// authService.jsx

export const AuthService = {
    // Fetch user from local storage
    getUser: () => {
      const user = localStorage.getItem("user");
      return user ? JSON.parse(user) : null;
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
      const { token, ...user } = userData;
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      console.log("User set:", user);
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
  