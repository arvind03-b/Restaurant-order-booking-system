import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';

const AdminDashboard = () => {
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!isAuthenticated || user?.role !== 'admin') {
    return <div className="p-20 text-center text-xl text-red-600 font-bold">Access Denied! Admin Privileges Required.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Restaurant Dashboard</h1>
        <button 
          onClick={() => { dispatch(logout()); navigate('/'); }}
          className="bg-gray-800 text-white px-4 py-2 rounded-lg font-medium"
        >
          Exit Admin
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-500 text-sm">Total Orders Today</p>
          <p className="text-3xl font-black text-gray-900">42</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-500 text-sm">Total Revenue</p>
          <p className="text-3xl font-black text-primary">₹12,450</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-500 text-sm">Active Tables</p>
          <p className="text-3xl font-black text-gray-900">12 / 20</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-500 text-sm">New Customers</p>
          <p className="text-3xl font-black text-gray-900">8</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Live Orders & Tables</h2>
        </div>
        <div className="p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 border-b border-gray-100">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Table/Name</th>
                <th className="pb-3">Items</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-50">
                <td className="py-4 font-medium text-gray-900">#ORD-092</td>
                <td className="py-4">Table 5</td>
                <td className="py-4">2x Pizza, 1x Cola</td>
                <td className="py-4 font-bold">₹1,150</td>
                <td className="py-4"><span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">Preparing</span></td>
                <td className="py-4"><button className="text-primary font-bold hover:underline">Mark Ready</button></td>
              </tr>
              <tr className="border-b border-gray-50">
                <td className="py-4 font-medium text-gray-900">#ORD-091</td>
                <td className="py-4">VIP 2</td>
                <td className="py-4">1x Biryani, 2x Roti</td>
                <td className="py-4 font-bold">₹850</td>
                <td className="py-4"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Served</span></td>
                <td className="py-4"><button className="text-gray-500 font-bold hover:underline">Close</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
