import React from 'react';
import SectionHeader from '../components/ui/SectionHeader';

const NewArrival: React.FC = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20">
      <SectionHeader tag="Featured" title="New Arrival" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
        {/* PlayStation */}
        <div className="relative bg-black text-white p-8 flex items-end rounded min-h-[300px] md:min-h-[600px]">
          <img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/1c36/0f79/0c1817d3afa266b3c9f8c81ff0ed4428?Expires=1762128000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=RGOpGzuCXUN6GZ2Dux3RXHGENUbKBMcKou-kEsddpeg5l~8EwDTeIJFFTezudFlxzWtr6~jQIXb8KgzNF00kuHh56mLWuno93-uxI32H4cR6kmipR7eTsrnIhk96A6NVOLUtWB8kBg3n8nAuLyc~vUbOqvVUjojBKwG3MBv8caHhLrzJTcpzWXv02lZTbm8kDW~SbR1a05H8q9xY1A9oo9ugnAnrCicfT-0zLARxGPt36LDJwxRuYAo4S2FNput-MhiwdY7pXGnYxtdMtgsv6FUdBSZ8VbwDh4fDcd7YbcXVlKUNEZhSuYt~GQKba6jJ0NfRJnSm487d6gFsGFGhqw__" alt="PlayStation 5" className="absolute inset-0 w-full h-full object-cover object-right-bottom" />
          <div className="relative z-10">
            <h3 className="text-2xl font-inter font-semibold">PlayStation 5</h3>
            <p className="max-w-xs my-4">Black and White version of the PS5 coming out on sale.</p>
            <a href="#" className="font-medium underline">Shop Now</a>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          {/* Women's Collections */}
          <div className="relative bg-black text-white p-8 flex items-end rounded min-h-[284px]">
             <img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/455c/8d64/08463f7e8f57dd3048a2444dbfa0cb90?Expires=1762128000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ro57wBIEAZE8Gc12nOyu1zw7NYjiq~J5dBJ~cdUnZ6A3BBD0bSA1U~V0pdEcSUaoCbe23l2Bd-r75XgxUqksJEbociK2kMrYUhtrDEGqZFSVWZvBY4mpOtjn9VTgzMPl3A5SF6L4xQQyE4GIR7OYGEnVKLoawoyTUHObw1lYAQzIxYe4y1Dlg9udlXYATsxyLZ2nn7EPXs4wEKCB9Zo7MRrL-Am2eb7WFie6pm18k7WzK1LQPWSvoDWNZF1mOt3NZxbbIw8zWLiBQ1Gs9KNuo3txmyPX4c3PJUzIzZUNHRb0FMw5o4yu9SQTiASsL5yo9MKhmwamr8K9V1AXPgRbUw__" alt="Woman in hat" className="absolute inset-0 w-full h-full object-cover" />
            <div className="relative z-10">
              <h3 className="text-2xl font-inter font-semibold">Women’s Collections</h3>
              <p className="max-w-xs my-4">Featured woman collections that give you another vibe.</p>
              <a href="#" className="font-medium underline">Shop Now</a>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Speakers */}
            <div className="relative bg-black text-white p-8 flex items-end rounded min-h-[284px]">
              <img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/e565/9d57/2977438364a41d7e8c9d1e9a794d43ed?Expires=1762128000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=MdYObaTraUnPhTyZ8xaQplQcHUXLNut172hRYlSI55DGVp1I~XrS7SZw05MVbX53o3dtrKuT-KhxFqTUALLr8j2LtYZMkphkBQ7GRErK2NQBKWHBDVfwhtWTHulfv95Ro~LORVnnI0u~F~6egSK7UAmVbFWHDOVyrApXsLuZoH8cxgLCH6BiPjF-hB7HTJV7Sb6hpepGRiccr23hwYht84oYsHZEP7kOeOLjQjKX5YTyYyKsmU9O0XwWbhVmRYK7zGrNwWBcKco3MEbBrbycjTrCBuleyEyFMtOi2jUzA57A8nMbPvQKcLBeT3JPGVKQQlHzDfemZsKUpInRLZ1rpw__" alt="Amazon Echo" className="absolute inset-0 w-full h-full object-contain" />
              <div className="relative z-10">
                <h3 className="text-2xl font-inter font-semibold">Speakers</h3>
                <p className="my-2">Amazon wireless speakers</p>
                <a href="#" className="font-medium underline">Shop Now</a>
              </div>
            </div>
            {/* Perfume */}
            <div className="relative bg-black text-white p-8 flex items-end rounded min-h-[284px]">
              <img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/1531/5cd1/5102562cf220504d288fa568eaa816dd?Expires=1762128000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=NaNPhG5bhuyxbpEsd1yPye6T03diNRqxGna~k1bZlbrNcCgaqgl6qbjiQwsMMazlxCEwI3pGpiTjq4cEjhAlzL5gAp-VQMJAC~sXCvjtXBCDhU9m3sNCWEPFUz87MsmGE~8jkiHHbiLbYju-7dwiBnKRszo3Ljx4tgXz3J4ZdEhmf0o3aOAymkRomyOe0He1X8UJ8F3b9V5GPiHSAb1LbPZnQ3IhYqBAe0gbp9wnfNxB8NO8yLnBW1c-jMuWRyKBIrU6fW-YMacKM-bLAFAKQWYDjcdLitvx2mLEiglwDqmFUVSVG~YO1AEdRJpo~sI6LVgmUMtSXe05Q~hCDlKHbQ__" alt="Gucci Perfume" className="absolute inset-0 w-full h-full object-contain" />
              <div className="relative z-10">
                <h3 className="text-2xl font-inter font-semibold">Perfume</h3>
                <p className="my-2">GUCCI INTENSE OUD EDP</p>
                <a href="#" className="font-medium underline">Shop Now</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrival;
