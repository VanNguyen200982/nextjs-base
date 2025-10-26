import React from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import ProductCard from '../components/ProductCard';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { flashSales } from '../data/mockData';

const FlashSales: React.FC = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
        <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-20">
          <SectionHeader tag="Today's" title="Flash Sales" />
          <div className="flex items-end gap-4 font-inter">
            <div>
              <p className="text-xs font-medium">Days</p>
              <p className="text-3xl font-bold">03</p>
            </div>
            <span className="text-2xl text-primary font-bold">:</span>
            <div>
              <p className="text-xs font-medium">Hours</p>
              <p className="text-3xl font-bold">23</p>
            </div>
            <span className="text-2xl text-primary font-bold">:</span>
            <div>
              <p className="text-xs font-medium">Minutes</p>
              <p className="text-3xl font-bold">19</p>
            </div>
            <span className="text-2xl text-primary font-bold">:</span>
            <div>
              <p className="text-xs font-medium">Seconds</p>
              <p className="text-3xl font-bold">56</p>
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 mt-4 md:mt-0">
          <button className="bg-neutral-200 rounded-full p-3"><ArrowLeft size={20} /></button>
          <button className="bg-neutral-200 rounded-full p-3"><ArrowRight size={20} /></button>
        </div>
      </div>
      <div className="flex gap-8 overflow-x-auto pb-4 -mx-4 px-4">
        {flashSales.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
       <div className="text-center mt-10">
          <button className="bg-primary text-white px-12 py-4 rounded hover:bg-red-700 transition-colors">
            View All Products
          </button>
        </div>
    </section>
  );
};

export default FlashSales;
