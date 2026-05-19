import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';

const stateDishes = [
  { id: '101', state: 'Punjab', name: 'Amritsari Kulcha & Chole', price: 250, type: 'veg', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80', description: 'Crispy stuffed bread served with spicy chickpea curry.' },
  { id: '102', state: 'Maharashtra', name: 'Misal Pav', price: 120, type: 'veg', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80', description: 'Spicy curry made of sprouted moth beans topped with farsan.' },
  { id: '103', state: 'Gujarat', name: 'Dhokla & Khandvi Platter', price: 180, type: 'veg', image: 'https://images.unsplash.com/photo-1593701460592-2b6279fcc253?auto=format&fit=crop&w=800&q=80', description: 'Steamed savory cakes made from gram flour.' },
  { id: '104', state: 'West Bengal', name: 'Kosha Mangsho', price: 450, type: 'non-veg', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80', description: 'Slow-cooked spicy Bengali mutton curry.' },
  { id: '105', state: 'Kerala', name: 'Kerala Fish Curry', price: 380, type: 'non-veg', image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80', description: 'Tangy and spicy fish curry made with coconut milk and kokum.' },
  { id: '106', state: 'Rajasthan', name: 'Dal Baati Churma', price: 320, type: 'veg', image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?auto=format&fit=crop&w=800&q=80', description: 'Traditional Rajasthani dish with baked wheat balls and lentils.' },
  { id: '107', state: 'Tamil Nadu', name: 'Chettinad Chicken', price: 350, type: 'non-veg', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80', description: 'Fiery chicken curry cooked with roasted spices.' },
  { id: '108', state: 'Delhi', name: 'Chole Bhature', price: 150, type: 'veg', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80', description: 'Fluffy fried bread served with spicy chickpeas.' },
  { id: '109', state: 'Goa', name: 'Goan Prawn Curry', price: 420, type: 'non-veg', image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80', description: 'Prawns cooked in a rich coconut gravy.' },
  { id: '110', state: 'Hyderabadi', name: 'Hyderabadi Dum Biryani', price: 400, type: 'non-veg', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80', description: 'Classic spiced rice cooked with marinated chicken.' },
];

const Menu = () => {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDishes = stateDishes.filter(dish => 
    dish.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    dish.state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Taste of India</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Explore authentic, famous dishes from every corner of India.</p>
        <div className="mt-8 max-w-md mx-auto">
          <input 
            type="text" 
            placeholder="Search by state or dish name..."
            className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDishes.map(dish => (
          <div key={dish.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
            <div className="relative h-56">
              <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-sm font-bold">
                📍 {dish.state}
              </div>
              <div className={`absolute top-4 right-4 w-5 h-5 rounded-sm border-2 ${dish.type === 'veg' ? 'border-green-600 bg-green-50' : 'border-red-600 bg-red-50'} flex items-center justify-center`}>
                <div className={`w-2.5 h-2.5 rounded-full ${dish.type === 'veg' ? 'bg-green-600' : 'bg-red-600'}`}></div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{dish.name}</h3>
              <p className="text-gray-600 mb-4 text-sm h-10">{dish.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-black text-primary">₹{dish.price}</span>
                <button 
                  onClick={() => dispatch(addItem(dish))}
                  className="bg-gray-900 hover:bg-primary text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
