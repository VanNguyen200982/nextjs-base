import React from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import ProductCard from '../components/ProductCard';
import { ourProducts } from '../data/mockData';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const OurProducts: React.FC = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20">
      <div className="flex justify-between items-end mb-10">
        <SectionHeader tag="Our Products" title="Explore Our Products" />
        <div className="hidden md:flex items-center gap-2">
          <button className="bg-neutral-200 rounded-full p-3"><ArrowLeft size={20} /></button>
          <button className="bg-neutral-200 rounded-full p-3"><ArrowRight size={20} /></button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {ourProducts.map(product => (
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

export default OurProducts;
