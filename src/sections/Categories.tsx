import React from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import CategoryCard from '../components/CategoryCard';
import { ArrowLeft, ArrowRight, Smartphone, Monitor, Watch, Camera, Headphones, Gamepad } from 'lucide-react';

const categories = [
  { name: 'Phones', icon: <Smartphone size={56} /> },
  { name: 'Computers', icon: <Monitor size={56} /> },
  { name: 'SmartWatch', icon: <Watch size={56} /> },
  { name: 'Camera', icon: <Camera size={56} />, isActive: true },
  { name: 'HeadPhones', icon: <Headphones size={56} /> },
  { name: 'Gaming', icon: <Gamepad size={56} /> },
];

const Categories: React.FC = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20 border-t pt-16">
      <div className="flex justify-between items-end mb-10">
        <SectionHeader tag="Categories" title="Browse By Category" />
        <div className="hidden md:flex items-center gap-2">
          <button className="bg-neutral-200 rounded-full p-3"><ArrowLeft size={20} /></button>
          <button className="bg-neutral-200 rounded-full p-3"><ArrowRight size={20} /></button>
        </div>
      </div>
      <div className="flex gap-8 overflow-x-auto pb-4 -mx-4 px-4">
        {categories.map((category, index) => (
          <CategoryCard key={index} name={category.name} icon={category.icon} isActive={category.isActive} />
        ))}
      </div>
    </section>
  );
};

export default Categories;
