import React from 'react';

const HomePage: React.FC = () => {
  return (
    <main className="flex flex-col items-center bg-secondary text-gray-800">
      <section className="relative w-full h-[60vh] bg-pink-300 flex items-center justify-center">
        <h1 className="text-6xl font-bold text-white">Sweet Oven Bakery</h1>
        <p className="mt-4 text-2xl italic text-white">Freshly baked happiness every day</p>
        <div className="absolute bottom-10 flex space-x-4">
          <button className="px-6 py-2 bg-white text-pink-600 font-semibold rounded shadow hover:shadow-lg transition duration-300">View Our Menu</button>
          <button className="px-6 py-2 bg-pink-600 text-white font-semibold rounded shadow hover:shadow-lg transition duration-300">Order on WhatsApp</button>
        </div>
      </section>

      <section className="py-16 px-4 text-center">
        <h2 className="text-4xl font-bold">About Us</h2>
        <p className="mt-4 text-lg">At Sweet Oven Bakery, we specialize in handmade cakes, cupcakes, and pastries using fresh ingredients and daily baking.</p>
      </section>

      <section className="py-16 px-4">
        <h2 className="text-4xl font-bold text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
          {['Chocolate Truffle Cake', 'Red Velvet Cake', 'Blueberry Cheesecake', 'Cupcake Box'].map((item, index) => (
            <div key={index} className="border rounded-lg p-4 shadow hover:shadow-lg transition duration-300">
              <img src={`/${item.toLowerCase().replace(/ /g, '-')}.jpg`} alt={item} className="w-full h-32 object-cover rounded" />
              <h3 className="text-xl font-semibold mt-2">{item}</h3>
              <p className="text-gray-600">Deliciously made with love</p>
              <p className="text-lg font-bold mt-2">₹499</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 bg-pink-100 text-center">
        <h2 className="text-4xl font-bold">Customer Reviews</h2>
        <div className="mt-8 flex flex-col space-y-4">
          {['"Best cakes in town!"', '"I love their red velvet!"', '"Fresh and tasty every time!"'].map((review, index) => (
            <div key={index} className="bg-white p-4 rounded shadow">
              <p className="italic">{review}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 text-center">
        <h2 className="text-4xl font-bold">Why Choose Us</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
          {['Fresh Ingredients', 'Custom Cakes', 'Same Day Delivery', 'Affordable Prices'].map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-16 h-16 bg-pink-300 rounded-full flex items-center justify-center mb-2">
                <span className="text-3xl">🍰</span>
              </div>
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-8 bg-pink-300 text-center text-white">
        <h2 className="text-2xl font-bold">Special Offer!</h2>
        <p className="mt-2">Get 10% off on your first order!</p>
      </section>
    </main>
  );
};

export default HomePage;