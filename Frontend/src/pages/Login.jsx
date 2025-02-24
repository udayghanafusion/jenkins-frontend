import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthService } from '../service/authService'; 
import { postRequest } from './api';
import logo from '../assets/logo.jpg'; 
import { EmployeeService } from '../service/employeeService';


const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (!email || !password) {
            setError("Please enter both email and password.");
            return;
        }

        try {
            const response = await postRequest('/auth/login', { email, password });
            console.log(response);

            if (response && response.accessToken) {
                const { accessToken, role, employeeId } = response;

                // Using AuthService to handle user data
                AuthService.setUser({ token: accessToken, role, employeeId });
                if (role === 'HR') {
                    navigate('/hr/dashboard');
                } else if (role === 'EMPLOYEE') {
                    navigate('/employee/dashboard');
                } else if (role === 'ADMIN') {
                    navigate('/admin/dashboard');
                } else if (role === 'TEMPORARY_Admin') {
                    navigate('/temporary/admin/dashboard');
                } else {
                    setError('Unknown role. Please contact support.');
                }
            } else {
                setError(response?.message || 'Login failed. Please check your credentials.');
            }
            
        } catch (error) {
            console.error("Login request error:", error);
            setError('Invalid login credentials.');
        }
    };

    return (
        <div className="flex h-screen items-center justify-center bg-gradient-to-r from-gray-300 from-10% to-teal-800 to-90%">
            <div className="flex w-2/4 bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="w-1/2 bg-teal-800 p-8 flex flex-col items-center justify-center rounded-r-3xl">
                    <img src={logo} alt="Company Logo" className="w-36 mb-4 invert mix-blend-lighten brightness-1000 contrast-200" />
                    <h2 className="text-white text-2xl font-bold">Welcome's you ....</h2>
                </div>
                <div className="w-1/2 p-8">
                    <h2 className="text-teal-800 text-2xl font-bold mb-6">Login to your Account</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-700">Email</label>
                            <input
                                type="email"
                                className="w-full px-3 py-2 border rounded"
                                placeholder="Enter Your Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoFocus
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="block text-gray-700">Password</label>
                            <input
                                type="password"
                                className="w-full px-3 py-2 border rounded"
                                placeholder="*******"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
                        <div className="mb-4 flex items-center justify-between">
                            <label className="inline-flex items-center">
                                <input type="checkbox" className="form-checkbox" />
                                <span className="ml-2 text-gray-700">Remember Me</span>
                            </label>
                            <a href="#" className="text-teal-600">Forgot Password?</a>
                        </div>
                        <div className="mb-4">
                            <button type="submit" className="w-full bg-teal-700 text-white py-2 rounded hover:bg-teal-800 transition duration-300">Login</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
