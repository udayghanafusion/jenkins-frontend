import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),

  setUser: (userData) => {
    const { token, ...user } = userData;
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);
    console.log("User set:", user);  
    set({ user, token, isAuthenticated: true });
  },

  
  logout: () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    console.log("User logged out.");  
    set({ user: null, token: null, isAuthenticated: false });
  },

  
  loadUserFromLocalStorage: () => {
    const userData = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (userData && token) {
      console.log("Loaded user from localStorage:", JSON.parse(userData));  
      set({ user: JSON.parse(userData), token, isAuthenticated: true });
    }
  },

  
  saveUserToLocalStorage: (user) => {
    localStorage.setItem("user", JSON.stringify(user));
  },
}));


