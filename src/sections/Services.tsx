import React from 'react';
import { Truck, Headphones, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: <Truck size={40} />,
    title: 'FREE AND FAST DELIVERY',
    description: 'Free delivery for all orders over $140',
  },
  {
    icon: <Headphones size={40} />,
    title: '24/7 CUSTOMER SERVICE',
    description: 'Friendly 24/7 customer support',
  },
  {
    icon: <ShieldCheck size={40} />,
    title: 'MONEY BACK GUARANTEE',
    description: 'We return money within 30 days',
  },
];

const Services: React.FC = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 my-20">
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-20">
        {services.map((service, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="bg-gray-300 rounded-full p-2 mb-4">
              <div className="bg-black text-white rounded-full p-3">
                {service.icon}
              </div>
            </div>
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
