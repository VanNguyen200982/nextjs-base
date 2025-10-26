import React from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import ProductCard from '../components/ProductCard';
import { bestSelling } from '../data/mockData';

const BestSelling: React.FC = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20">
      <div className="flex justify-between items-center mb-10">
        <SectionHeader tag="This Month" title="Best Selling Products" />
        <button className="bg-primary text-white px-12 py-4 rounded hover:bg-red-700 transition-colors">
          View All
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {bestSelling.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default BestSelling;
