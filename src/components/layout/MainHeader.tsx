import React from 'react';
import { Search, Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const MainHeader: React.FC = () => {
  return (
    <div className="border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold font-inter tracking-wider">Exclusive</h1>
        <nav className="hidden lg:flex items-center gap-12">
          <Link to="/" className="text-base relative after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:w-full after:h-[1px] after:bg-black">Home</Link>
          <Link to="/contact" className="text-base">Contact</Link>
          <Link to="/about" className="text-base">About</Link>
          <Link to="/signup" className="text-base">Sign Up</Link>
        </nav>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center bg-neutral-200 px-5 py-2 rounded">
            <input type="text" placeholder="What are you looking for?" className="bg-transparent outline-none text-xs w-48" />
            <Search size={20} className="text-gray-600" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative">
              <Heart size={24} />
              <span className="absolute -top-1 -right-2 bg-primary text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">4</span>
            </button>
            <button className="relative">
              <ShoppingCart size={24} />
              <span className="absolute -top-1 -right-2 bg-primary text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">2</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainHeader;
