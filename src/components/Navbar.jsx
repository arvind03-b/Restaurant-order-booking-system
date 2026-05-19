import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingCart, User, Menu } from 'lucide-react';

const Navbar = () => {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <nav className="fixed w-full z-50 glass transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
              <span className="text-3xl">🍽️</span> 
              <span>TasteBite</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-800 hover:text-primary font-medium transition-colors">Home</Link>
            <Link to="/menu" className="text-gray-800 hover:text-primary font-medium transition-colors">Menu</Link>
            <Link to="/about" className="text-gray-800 hover:text-primary font-medium transition-colors">About</Link>
            <Link to="/gallery" className="text-gray-800 hover:text-primary font-medium transition-colors">Gallery</Link>
            <Link to="/contact" className="text-gray-800 hover:text-primary font-medium transition-colors">Contact</Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <Link to="/cart" className="relative text-gray-800 hover:text-primary transition-colors">
              <ShoppingCart size={24} />
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalQuantity}
                </span>
              )}
            </Link>
            <div className="hidden md:flex items-center gap-4">
              <Link to="/login" className="text-gray-800 hover:text-primary font-medium">Login</Link>
              <Link to="/register" className="bg-primary text-white px-5 py-2 rounded-full font-medium hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30">
                Register
              </Link>
            </div>
            {/* Mobile menu button */}
            <button className="md:hidden text-gray-800">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
