import React from 'react';
import Hero from '../sections/Hero';
import FlashSales from '../sections/FlashSales';
import Categories from '../sections/Categories';
import BestSelling from '../sections/BestSelling';
import FeaturedProduct from '../sections/FeaturedProduct';
import OurProducts from '../sections/OurProducts';
import NewArrival from '../sections/NewArrival';
import Services from '../sections/Services';

const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <FlashSales />
      <Categories />
      <BestSelling />
      <FeaturedProduct />
      <OurProducts />
      <NewArrival />
      <Services />
    </main>
  );
};

export default HomePage;
