import React from 'react';
import { cars } from '../data/cars';
import { useAppContext } from '../context/AppContext';
import { formatPrice } from '../utils/format';

const Pricing = () => {
  const { currency, setCurrency } = useAppContext();

  return (
    <section id="pricing" className="py-20 bg-gray-900 border-y border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Pricing</h2>
          <p className="text-gray-400 mb-8">Transparent pricing for premium machines.</p>
          
          <div className="inline-flex bg-gray-800 p-1 rounded-lg border border-gray-700">
            {['INR', 'USD', 'EUR'].map(c => (
              <button
                key={c}
                className={`px-6 py-2 rounded-md font-medium transition ${
                  currency === c ? 'bg-brand-cyan text-brand-navy' : 'text-gray-400 hover:text-white'
                }`}
                onClick={() => setCurrency(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map(car => (
            <div key={car.id} className="bg-brand-navy border border-gray-800 rounded-xl p-8 hover:border-brand-cyan transition group">
              <h3 className="text-2xl font-bold mb-2">{car.model}</h3>
              <p className="text-gray-400 mb-6">{car.type}</p>
              
              <div className="text-4xl font-bold text-white mb-8 flash-price" key={`price-${car.id}-${currency}`}>
                {formatPrice(car.priceINR, currency)}
              </div>
              
              <button className="w-full bg-transparent border-2 border-brand-cyan text-brand-cyan hover:bg-brand-cyan hover:text-brand-navy py-3 rounded-lg font-bold transition">
                Build & Price
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
