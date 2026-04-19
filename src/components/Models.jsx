import React, { useEffect, useState } from 'react';
import { cars } from '../data/cars';
import { useAppContext } from '../context/AppContext';
import { formatPrice } from '../utils/format';

const Models = () => {
  const { filters, setFilters, currency, highlightedModel } = useAppContext();
  const [visibleCars, setVisibleCars] = useState(cars);

  const filterTypes = ['All', 'SUV', 'Electric', 'Sports', 'Hatchback', 'Sedan'];

  useEffect(() => {
    let filtered = cars;
    
    // Type filtering
    if (filters.type && filters.type !== 'all') {
      // Map basic types to matching strings
      const typeTerm = filters.type.toLowerCase();
      filtered = filtered.filter(car => car.type.toLowerCase().includes(typeTerm));
    }
    
    // Price filtering
    if (filters.maxPrice) {
      filtered = filtered.filter(car => car.priceINR <= filters.maxPrice);
    }
    
    setVisibleCars(filtered);
  }, [filters]);

  return (
    <section id="models" className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold mb-10 text-center">Our Models</h2>
      
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {filterTypes.map(type => (
          <button
            key={type}
            onClick={() => setFilters({ ...filters, type: type.toLowerCase() })}
            className={`px-6 py-2 rounded-full transition ${
              filters.type === type.toLowerCase() 
                ? 'bg-brand-cyan text-brand-navy font-bold' 
                : 'bg-transparent border border-gray-600 text-gray-300 hover:border-brand-cyan'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cars.map(car => {
          const isVisible = visibleCars.some(vc => vc.id === car.id);
          const isHighlighted = highlightedModel.model && car.model.toLowerCase().includes(highlightedModel.model.toLowerCase());

          return (
            <div 
              key={car.id} 
              className={`relative bg-gray-900 rounded-2xl overflow-hidden transition-all duration-500 border-2 ${
                isHighlighted ? 'border-brand-cyan shadow-[0_0_20px_rgba(0,212,255,0.4)] scale-105 z-10' : 'border-gray-800'
              } ${!isVisible ? 'opacity-20 grayscale scale-95 pointer-events-none' : 'opacity-100 group hover:-translate-y-2'}`}
            >
              {isHighlighted && highlightedModel.reason && (
                <div className="absolute top-4 left-4 right-4 bg-brand-cyan text-brand-navy font-bold text-sm px-4 py-2 rounded-lg text-center z-20 animate-bounce">
                  ✨ {highlightedModel.reason}
                </div>
              )}
              
              <div className="h-48 bg-gray-800 w-full flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition duration-500">
                {car.image ? (
                  <img src={car.image} alt={car.model} className="object-cover w-full h-full" />
                ) : (
                  <>
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-cyan to-transparent"></div>
                    <span className="text-4xl">🚘</span>
                  </>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-bold">{car.model}</h3>
                  <span className="bg-gray-800 text-xs px-2 py-1 rounded text-brand-cyan border border-brand-cyan/30">
                    {car.type}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{car.description}</p>
                
                <div className="text-xl font-semibold mb-6 text-brand-cyan flash-price" key={currency}>
                  {formatPrice(car.priceINR, currency)}
                </div>
                
                <button className="w-full bg-brand-navy border border-brand-cyan text-white hover:bg-brand-cyan hover:text-brand-navy transition py-3 rounded-lg font-medium">
                  Learn More
                </button>
              </div>
            </div>
          );
        })}
      </div>
      
      {visibleCars.length === 0 && (
        <div className="text-center text-gray-400 mt-10">
          No models found matching your criteria.
        </div>
      )}
    </section>
  );
};

export default Models;
