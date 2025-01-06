import axios from 'axios';

// Create the axios instance
const api = axios.create({
    baseURL: 'http://localhost:8086/api', // Adjust the base URL if necessary
});

// Helper function to get the token from localStorage
const getToken = () => {
    return localStorage.getItem('token');
};

export const postRequest = async (url, data) => {
    const token = getToken();

    try {
        const response = await api.post(url, data, {
            headers: {
                'Authorization': token ? `Bearer ${token}` : '', // Add Authorization header if token exists
                'Content-Type': 'application/json',
            },
        });

        // Log the response for debugging
        console.log("Full response from server:", response);

        return response.data; // Ensure the correct response data is returned
    } catch (error) {
        console.error("Error in request:", error);
        handleApiError(error);
    }
};

// Error handling function
const handleApiError = (error) => {
    console.error("API Error: ", error);
    if (error.response) {
        // Server-side error
        if (error.response.status === 401) {
            alert('Unauthorized: Please log in again');
        } else if (error.response.status === 403) {
            alert('Forbidden: You do not have permission to access this resource');
        } else {
            alert(`Server error: ${error.response.data.message || error.response.statusText}`);
        }
    } else {
        // Client-side error (e.g., no response from the server)
        alert('Network error: Please check your internet connection');
    }
};

export default api;
