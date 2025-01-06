// import React from 'react'

// const Navbar = () => {
//   return (
//     <div className='flex items-center text-white h-12 bg-teal-600 px-5 justify-between bg-fixed'>
//         <p>Welcome</p>
//         <div>
//         <button className='px-4 py-1 bg-teal-700 hover:bg-teal-800'>Logout</button>
//         </div>
//     </div>
//   )
// }

// export default Navbar

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export default function Navbar() {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-teal-600 shadow-md p-3.5">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-white">WELCOME</h1>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 text-white hover:text-white-900"
        >
          <LogOut className="h-5 w-5 text-white" />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
}
