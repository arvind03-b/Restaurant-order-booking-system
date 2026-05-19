import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';

const UserDashboard = () => {
  const { user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  if (!user) {
    return <div className="p-20 text-center text-xl">Please login to view your dashboard.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}!</h1>
            <p className="text-gray-500 mt-1">{user.email}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Logout
          </button>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Orders</h2>
          <div className="space-y-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-sm text-gray-500">Order #ORD-9824</p>
                  <p className="font-bold text-gray-900">Table: Window Seat 5</p>
                </div>
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                  Completed
                </div>
              </div>
              <p className="text-gray-700">1x Truffle Mushroom Pizza, 2x Coca Cola</p>
              <p className="text-primary font-bold mt-2">₹540.00</p>
            </div>
            
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-sm text-gray-500">Order #ORD-7612</p>
                  <p className="font-bold text-gray-900">Table: VIP 2</p>
                </div>
                <div className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold">
                  Preparing
                </div>
              </div>
              <p className="text-gray-700">2x Mutton Biryani, 1x Paneer Tikka Masala</p>
              <p className="text-primary font-bold mt-2">₹1480.00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
