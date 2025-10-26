import React from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';

const categories = [
  "Woman's Fashion",
  "Men's Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby's & Toys",
  "Groceries & Pets",
  "Health & Beauty"
];

const Hero: React.FC = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-10 border-t pt-10">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Side Navigation */}
        <div className="w-full lg:w-1/4 border-r pr-4">
          <ul className="space-y-4">
            {categories.map((category, index) => (
              <li key={index} className="flex justify-between items-center cursor-pointer hover:font-semibold">
                <span>{category}</span>
                {(category === "Woman's Fashion" || category === "Men's Fashion") && <ChevronRight size={20} />}
              </li>
            ))}
          </ul>
        </div>

        {/* Hero Banner */}
        <div className="flex-1">
          <div className="bg-black text-white p-8 md:p-16 h-full flex items-center" style={{ backgroundImage: `url('https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/dc40/ba89/7215f42e5883a64157f0aa3a4d1a866a?Expires=1762128000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=gBsbyshsiKzp0872u77~2aDIUqz1Skt-Y2jNCNENILBo1tFKjXgOZlDsZ9zSlpjvn1Tn3s~W5~k034jm3CPuVBqPdRZEXyvaFQ3uDd0t2JS9CshCKUrgjwdSREUsB4T8oDTvwsSr2zRyB4iD4vcIhg3IGlgtcwnOp8GVhrHCtEFXdk2mrAip-Lhz06DkRcND1g9CTdZJ308523kVZAlMeAEuXidRZRMbZ~dvJg1AeQmFThu9b602ImZ6cvuC-UXJvAXWUwRQlcDPeCed-fHwkdbd7aIZcp7Xv88Vc4U9Gh1KD3dNID1lQYm~Eiv9Rn0ZwZIjfjtlQrjI~tDX3Q5Z5g__')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'right center' }}>
            <div>
              <div className="flex items-center gap-6 mb-5">
                <img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/1126/a357/e5011a6f245df4c38eae015c7c9ccbe7?Expires=1762128000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=GWP1I1YGaZtbGOADPMrVoMAb7-JKba6QOeCirIjtooJKNXwEBrevaM5s-3W8dzihk6ipTjLMXOR5s4d2pf2BYUqrbxXCNFBagOs51SaA~MCP~NtzMEMpaVKtnjhsHCqsxnj9IMow-HjvBlQzGBHBtFWZPfgtq-oZzaEVQCYglrrujJQP2w~uJIW1VPTziSwU47RX1eWga17UH4D4I0tjJuN0fklOv4lwa8929h9ed~V3X5R5K8L0M6IhVpjT9eU7aFbYbp7KKOXT1dSP-93QFtrMxTQOioUiqMpi5K9JF7y78cQRhaotyxNb~W39ya9XlLNfGP23vhx5rCymN~4fqA__" alt="Apple Logo" className="w-10 h-12" />
                <p>iPhone 14 Series</p>
              </div>
              <h2 className="text-5xl font-inter font-semibold leading-tight mb-5 max-w-xs">Up to 10% off Voucher</h2>
              <a href="#" className="flex items-center gap-2 font-medium">
                <span className="border-b pb-1">Shop Now</span>
                <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
