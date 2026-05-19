import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const BookTable = () => {
  const { isAuthenticated } = useSelector(state => state.auth);
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '', guests: '2', date: '', time: '', specialRequests: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert("Please login first to book a table.");
      navigate('/login?redirect=book-table');
      return;
    }
    setSuccess(true);
    // Real API call to save booking
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Book a Table</h1>
      
      {success ? (
        <div className="bg-green-50 border border-green-200 p-8 rounded-2xl text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-green-800 mb-2">Table Booked Successfully!</h2>
          <p className="text-green-700">We have reserved a table for {formData.guests} guests on {formData.date} at {formData.time}.</p>
          <button onClick={() => setSuccess(false)} className="mt-6 bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700">Book Another</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
              <input 
                type="text" required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
              <select 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
                value={formData.guests} onChange={e => setFormData({...formData, guests: e.target.value})}
              >
                {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} Guests</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input 
                type="date" required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
                value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
              <input 
                type="time" required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
                value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests (Optional)</label>
            <textarea 
              rows="3"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
              value={formData.specialRequests} onChange={e => setFormData({...formData, specialRequests: e.target.value})}
            ></textarea>
          </div>
          <button type="submit" className="w-full bg-primary hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg transition-colors">
            Confirm Booking
          </button>
        </form>
      )}
    </div>
  );
};

export default BookTable;
