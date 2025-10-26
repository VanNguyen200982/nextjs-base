import React from 'react';
import { Send, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-neutral-100 pt-20 pb-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {/* Exclusive */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-inter">Exclusive</h3>
            <h4 className="text-xl font-medium">Subscribe</h4>
            <p>Get 10% off your first order</p>
            <div className="relative">
              <input type="email" placeholder="Enter your email" className="bg-transparent border border-gray-400 rounded py-2 px-4 w-full" />
              <Send className="absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Support</h3>
            <p className="max-w-[175px]">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
            <p>exclusive@gmail.com</p>
            <p>+88015-88888-9999</p>
          </div>

          {/* Account */}
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Account</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:underline">My Account</a></li>
              <li><a href="#" className="hover:underline">Login / Register</a></li>
              <li><a href="#" className="hover:underline">Cart</a></li>
              <li><a href="#" className="hover:underline">Wishlist</a></li>
              <li><a href="#" className="hover:underline">Shop</a></li>
            </ul>
          </div>

          {/* Quick Link */}
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Quick Link</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              <li><a href="#" className="hover:underline">Terms Of Use</a></li>
              <li><a href="#" className="hover:underline">FAQ</a></li>
              <li><a href="#" className="hover:underline">Contact</a></li>
            </ul>
          </div>

          {/* Download App */}
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Download App</h3>
            <p className="text-xs text-gray-400">Save $3 with App New User Only</p>
            <div className="flex gap-2 items-center">
              <img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/9913/87c0/5dd6d44594e01b675513068803e2426d?Expires=1762128000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ECdF6r9PnOPgZxX6vHZc0RFYs74bt~DzWyLu0HWV05PAFtI3vdJ-Lo9RuLa9QvdZhNqMVpc1OUHe6qlO22Wo5wVkm2j0lFxENVE8l6pRRmL~jiFkq~KDDNaR6eCE7ZPn2XXksKIpvNv3CGivxMvEovBkcxIx6S79ovo365sUmkrp63cFhGudSTVwQwHDeb7YO-FMF4x9i~-Tn3e6~16U~NxgblgF0cOkIiF-YGFZio39plJ89n3v~FTJRhrrH6amIoYWpmYafb4KSg-XOtUrOi9jp7uOorhuWMWcPY-knPjPtHQtLNUJFwTaDfdt5KNmG-xhBdeAntoXmRpNMjLqEA__" alt="QR Code" className="w-20 h-20" />
              <div className="flex flex-col gap-2">
                <a href="#"><img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/a61d/4c71/10b18ab55a1e1a07ebf54a46ebb07284?Expires=1762128000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=mqiVXErZmtr0JYufDkmpVfytPIw5vrjqyic4-EOvgOmG6SB00rN1IFx-MLmM9yWQT3XG0bELpY1PtyQMqQosKwiXbL4L7UxrSzvUQ0FzeYF3GV1dEONboOd5qutbF0fl45WrHWJS7mM0zl-GJ-8B05fPKPIt2xdHZ0YTqp5eQ8hR2er67yEI1PAhF~1wca1vR7opdzvly2d1okLr4FRpC5yKfLlJ5ZVBRWrnZtDPKqnhz~YD72pC7o~iyednLW24hOhZ6DiM2RkP74o1A1DDlOJnZl31evYWu0HX89Ao00-YOiPR5u4WhwabkwuPxlUEyDyImrRYEajh7NHd6a~Vgw__" alt="Google Play" className="h-10" /></a>
                <a href="#"><img src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/3893/2d5a/ccb54c528f9bcf326ca48ea29bd6d890?Expires=1762128000&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=NCzgtrj28Imlufq~FoaQmanPln4-PgImg0h8iQaETHg4PBTG1yln-GbiJCLD6Viot8EgN05-zoL-bGUtcAFwpRIpOo74pH1MMXxtrJZuqR2ZzH~iYzi94Trh5g9xqOR6C5yICCtXhfvax2RkkiUS-MQe1~CFtglvayAmYz3yM-TRARG3Gauaz1HV2FJUqn~byBEXiZ20IKqpGXDJGhXe7pzfODh72WHnZH~2mSVS~qx3x6Ymgdcem5BOnzP3bq0s~yfKeQ7tlyvhlSUDqgoSyLl11qHRx7n0O1KZfMcW4OC7A0XABCum-9zLMUX5iXcdNJfn48oO6FavM2U5Bym~Ag__" alt="App Store" className="h-10" /></a>
              </div>
            </div>
            <div className="flex gap-6 mt-4">
              <a href="#" aria-label="Facebook"><Facebook /></a>
              <a href="#" aria-label="Twitter"><Twitter /></a>
              <a href="#" aria-label="Instagram"><Instagram /></a>
              <a href="#" aria-label="LinkedIn"><Linkedin /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500">
          <p>&copy; Copyright Rimel 2025. All right reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
