import React from 'react';
import { Smartphone, Monitor, Watch, Camera, Headphones, Gamepad } from 'lucide-react';

interface CategoryCardProps {
  icon: React.ReactNode;
  name: string;
  isActive?: boolean;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ icon, name, isActive }) => {
  const baseClasses = "border border-gray-300 rounded w-[170px] h-[145px] flex flex-col items-center justify-center gap-4 transition-all duration-300";
  const activeClasses = "bg-primary text-white border-primary shadow-category-hover";
  const hoverClasses = "hover:bg-primary hover:text-white hover:border-primary hover:shadow-category-hover";

  return (
    <div className={`${baseClasses} ${isActive ? activeClasses : hoverClasses}`}>
      {icon}
      <span>{name}</span>
    </div>
  );
};

export default CategoryCard;
