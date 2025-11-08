import React from "react";
import Image from "next/image";

type Product = {
  id: number;
  title: string;
  price: number;
  oldPrice: number;
  rating: number;
  discount: number;
  image: string;
};

const Bestsellingproduct: React.FC = () => {
  const timeLeft = {
    days: 3,
    hours: 2,
    minutes: 19,
    seconds: 56,
  };

  const products: Product[] = [
    {
      id: 1,
      title: "The North Coart",
      price: 120,
      oldPrice: 160,
      rating: 88,
      discount: 40,
      image: "/Cart-bs.svg",
    },
    {
      id: 2,
      title: "Gucci duffle Bag",
      price: 960,
      oldPrice: 1160,
      rating: 75,
      discount: 35,
      image: "/Cart--2.svg",
    },
    {
      id: 3,
      title: "RGB Liquid cpu Cooler",
      price: 370,
      oldPrice: 480,
      rating: 99,
      discount: 30,
      image: "/Cart---33.svg",
    },
    {
      id: 4,
      title: "Small book self",
      price: 375,
      oldPrice: 480,
      rating: 99,
      discount: 25,
      image: "/Cart--44.svg",
    },
  ];

  return (
    <div className="p-6 space-y-5 ">
        <div>
        <h1 className="text-2xl font-bold text-[#DB4444] ">This month</h1>
        <br/>
      <header className="text-center mb-6 flex space-x-12">
        <p className="text-black font-[#36PX] font-semibold space-x-5 text-3xl">Best sellings product</p>
       
      </header>
      </div>


      {/* Products Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border rounded-md p-4 shadow-sm">
            <img
              src={product.image}
              alt={product.title}
              className="w-full mb-4"
            />
            <h3 className="font-semibold text-lg">{product.title}</h3>
            <p className="text-gray-500 line-through">${product.oldPrice}</p>
            <p className="text-red-500 font-bold">${product.price}</p>
            <p className="text-sm text-gray-400">
              ⭐ {product.rating} reviews • {product.discount}% off
            </p>
            <button className="mt-2 bg-black text-white px-4 py-2 rounded">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      
      <div className="justify-center pl-36 pt-20">
      <Image src="/Frame 600.svg" alt="frame" height={500}width={1170}/>
      
        
      </div>

     </div>
    
  );
};

export default Bestsellingproduct;