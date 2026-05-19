import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem } from '../store/cartSlice';

const featuredDishes = [
  {
    id: '1',
    name: 'Truffle Mushroom Pizza',
    description: 'Artisan pizza topped with wild mushrooms, truffle oil, and fresh mozzarella.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    type: 'veg',
    rating: 4.8
  },
  {
    id: '2',
    name: 'Double Smash Burger',
    description: 'Two smashed beef patties, cheddar cheese, caramelized onions, and our secret sauce.',
    price: 320,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    type: 'non-veg',
    rating: 4.9
  },
  {
    id: '3',
    name: 'Butter Chicken Masala',
    description: 'Tender chicken simmered in a rich, creamy tomato gravy. Served with garlic naan.',
    price: 480,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
    type: 'non-veg',
    rating: 4.7
  },
  {
    id: '4',
    name: 'Paneer Tikka Masala',
    description: 'Grilled paneer cubes in a spiced tomato-onion gravy, perfectly creamy and smoky.',
    price: 380,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    type: 'veg',
    rating: 4.6
  },
  {
    id: '5',
    name: 'Mutton Biryani',
    description: 'Fragrant basmati rice layered with slow-cooked mutton, saffron, and aromatic spices.',
    price: 550,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    type: 'non-veg',
    rating: 4.9
  },
  {
    id: '6',
    name: 'Gulab Jamun with Ice Cream',
    description: 'Warm, syrup-soaked dough balls served with rich vanilla bean ice cream.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1593701460592-2b6279fcc253?auto=format&fit=crop&w=800&q=80',
    type: 'veg',
    rating: 4.8
  }
];

const Home = () => {
  const dispatch = useDispatch();

  const handleAddToCart = (dish) => {
    dispatch(addItem(dish));
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80" 
            alt="Restaurant Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Experience Culinary <span className="text-primary">Excellence</span>
          </h1>
          <p className="text-xl text-gray-200 mb-10 drop-shadow-md">
            Discover a world of flavors with our chef-crafted dishes, made with the freshest ingredients and a touch of love.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-primary hover:bg-red-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-red-500/50">
              Order Now
            </button>
            <Link to="/book-table" className="bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/50 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center">
              Book a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Featured Dishes</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hand-picked selections from our chef, guaranteed to satisfy your cravings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredDishes.map((dish) => (
              <div key={dish.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={dish.image} 
                    alt={dish.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-md">
                    ⭐ {dish.rating}
                  </div>
                  <div className={`absolute top-4 left-4 w-4 h-4 rounded-full border-2 ${dish.type === 'veg' ? 'border-green-600 bg-green-100' : 'border-red-600 bg-red-100'} flex items-center justify-center`}>
                    <div className={`w-2 h-2 rounded-full ${dish.type === 'veg' ? 'bg-green-600' : 'bg-red-600'}`}></div>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col justify-between" style={{ minHeight: '220px' }}>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{dish.name}</h3>
                    <p className="text-gray-600 mb-6 line-clamp-2">{dish.description}</p>
                  </div>
                  
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-2xl font-black text-primary">₹{dish.price}</span>
                    <button 
                      onClick={() => handleAddToCart(dish)}
                      className="bg-gray-900 hover:bg-primary text-white px-5 py-2 rounded-full font-semibold transition-colors shadow-md hover:shadow-xl"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16">Browse by Category</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {['🍕 Pizza', '🍔 Burger', '🥤 Drinks', '🍰 Desserts', '🍛 Indian'].map(cat => (
              <div key={cat} className="flex flex-col items-center justify-center w-32 h-32 rounded-full bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/30 cursor-pointer transition-all transform hover:scale-105">
                <span className="text-3xl mb-2">{cat.split(' ')[0]}</span>
                <span className="font-semibold text-gray-700">{cat.split(' ')[1]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;