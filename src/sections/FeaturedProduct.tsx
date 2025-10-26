import React from 'react';

const FeaturedProduct: React.FC = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20">
      <div className="bg-black text-white flex flex-col md:flex-row items-center p-8 md:p-0">
        <div className="md:w-1/2 p-8 md:p-12 lg:p-16">
          <p className="text-secondary font-semibold mb-8">Categories</p>
          <h2 className="text-5xl font-inter font-semibold leading-tight mb-8">Enhance Your Music Experience</h2>
          <div className="flex gap-4 mb-8">
            <div className="bg-white text-black rounded-full w-16 h-16 flex flex-col items-center justify-center font-bold">
              <span>23</span>
              <span className="text-xs font-normal">Hours</span>
            </div>
            <div className="bg-white text-black rounded-full w-16 h-16 flex flex-col items-center justify-center font-bold">
              <span>05</span>
              <span className="text-xs font-normal">Days</span>
            </div>
            <div className="bg-white text-black rounded-full w-16 h-16 flex flex-col items-center justify-center font-bold">
              <span>59</span>
              <span className="text-xs font-normal">Minutes</span>
            </div>
            <div className="bg-white text-black rounded-full w-16 h-16 flex flex-col items-center justify-center font-bold">
              <span>35</span>
              <span className="text-xs font-normal">Seconds</span>
            </div>
          </div>
          <button className="bg-secondary text-white font-medium px-12 py-4 rounded hover:bg-green-700 transition-colors">
            Buy Now!
          </button>
        </div>
        <div className="md:w-1/2 flex justify-center items-center p-8">
          <img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/3cc9/43ca/7e210f637fc0504b7d93cd207df744c2?Expires=1762128000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=G3GUA6fkfVOOjQ9gaAqHauN9Vac1PqwuLawW4jxRFZk~UtouoXHRdlnW~vLmsC32IPmnCl003avJE-bJEK6B-xZhx4yu5HPUFtKAMMBfFOlNB3BUW33~b2BfVGulF8K2c4ZoTj9HeB0yVoi7UxTKzZm25Pr9uWrlifZcpbX2V5cR7Cp4sFBl1miAudoZbMfZDCJW4m9N5i2V6ciSeiNG7o~ETH4hhE5hqVw03dXAhapSF49S95qzMezDuqx208Y8KLIvMO8ZZ3Jczpy~i003kntdSTWVnCx3UEArKRjyE9O~s-jA-J1tdJC79iGnU0DwyWpPOMX98hcd7PE7unDmZQ__" alt="JBL Boombox" className="max-w-full h-auto" />
        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;
