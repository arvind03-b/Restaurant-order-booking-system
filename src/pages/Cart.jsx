import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from '../store/cartSlice';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const cartItems = useSelector(state => state.cart.items);
  const totalPrice = useSelector(state => state.cart.totalPrice);
  const { isAuthenticated } = useSelector(state => state.auth);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [tableName, setTableName] = useState('');

  const handleCheckout = () => {
    if (!isAuthenticated) {
      alert("Please login or register to complete your order.");
      navigate('/login?redirect=cart');
      return;
    }
    if (!tableName.trim()) {
      alert("Please enter your Table Name / Number.");
      return;
    }
    
    // Simulate order placement
    alert(`Order Placed Successfully for ${tableName}!`);
    navigate('/dashboard');
    // We would dispatch a clearCart action here in a real app
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added any food yet.</p>
          <Link to="/" className="bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-red-600 transition-colors">
            Browse Menu
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg">{item.name}</h3>
                  <div className="text-primary font-bold">₹{item.price.toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-3 bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
                  <button 
                    onClick={() => dispatch(removeItem(item.id))}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-primary font-bold text-xl"
                  >
                    -
                  </button>
                  <span className="font-bold w-4 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => dispatch(addItem(item))}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-primary font-bold text-xl"
                  >
                    +
                  </button>
                </div>
                <div className="font-bold text-gray-900 w-20 text-right">
                  ₹{item.totalPrice.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6 text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (5%)</span>
                  <span className="font-semibold text-gray-900">₹{(totalPrice * 0.05).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery/Service Fee</span>
                  <span className="font-semibold text-gray-900">₹40.00</span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-primary">₹{(totalPrice + (totalPrice * 0.05) + 40).toFixed(2)}</span>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Table Number / Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Table 5"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
                  value={tableName}
                  onChange={e => setTableName(e.target.value)}
                />
              </div>
              
              <button 
                onClick={handleCheckout}
                className="w-full bg-primary hover:bg-red-600 text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-red-500/30"
              >
                {isAuthenticated ? "Place Order" : "Login to Checkout"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
