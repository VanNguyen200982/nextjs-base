import React from 'react';
import { ChevronDown } from 'lucide-react';

const TopHeader: React.FC = () => {
  return (
    <div className="bg-black text-neutral-100 py-3">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-center md:justify-end items-center">
        <div className="flex items-center gap-2 text-sm text-center">
          <p className="flex-grow">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
          <a href="#" className="font-semibold underline ml-2 whitespace-nowrap">ShopNow</a>
        </div>
        <div className="hidden md:flex items-center gap-1 ml-auto">
          <span>English</span>
          <ChevronDown size={16} />
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
