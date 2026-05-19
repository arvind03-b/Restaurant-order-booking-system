import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginAdmin } from '../store/authSlice';

const AdminLogin = () => {
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if(password === 'admin123') {
      dispatch(loginAdmin());
      navigate('/admin/dashboard');
    } else {
      alert('Invalid admin password. Try admin123');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-gray-900 p-10 rounded-2xl shadow-xl">
        <h2 className="text-center text-3xl font-extrabold text-white mb-8">Admin Portal</h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="text-gray-300 block mb-2">Secret Password</label>
            <input 
              type="password" required
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-primary"
              value={password} onChange={e => setPassword(e.target.value)}
              placeholder="admin123"
            />
          </div>
          <button type="submit" className="w-full bg-primary hover:bg-red-600 text-white py-3 rounded-lg font-bold">
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
