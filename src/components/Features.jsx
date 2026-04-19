import React from 'react';
import { cars } from '../data/cars';
import { useAppContext } from '../context/AppContext';

const Features = () => {
  const { highlightedFeatureModel } = useAppContext();

  return (
    <section id="features" className="py-20 bg-gray-900 border-y border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-16 text-center">Key Features</h2>

        <div className="space-y-16">
          {cars.map((car, index) => {
            const isHighlighted = highlightedFeatureModel &&
              car.model.toLowerCase().includes(highlightedFeatureModel.toLowerCase());

            const isEven = index % 2 === 0;

            return (
              <div
                key={car.id}
                className={`flex flex-col md:flex-row gap-8 items-center transition-all duration-700 ${isHighlighted ? 'ring-2 ring-brand-cyan/50 bg-brand-cyan/5 rounded-2xl p-6 scale-[1.02]' : 'p-6'
                  } ${isEven ? '' : 'md:flex-row-reverse'}`}
              >
                <div className="w-full md:w-1/2">
                  <div className={`h-64 rounded-xl flex items-center justify-center bg-gray-800 overflow-hidden ${isHighlighted ? 'border border-brand-cyan shadow-lg shadow-brand-cyan/20' : ''}`}>
                    {car.image ? (
                      <img src={car.image} alt={car.model} className="object-cover w-full h-full hover:scale-105 transition duration-500" />
                    ) : (
                      <span className="text-5xl opacity-50">✨ {car.model}</span>
                    )}
                  </div>
                </div>

                <div className="w-full md:w-1/2 space-y-4">
                  <h3 className="text-3xl font-bold text-white flex items-center gap-3">
                    {car.model}
                    {isHighlighted && <span className="text-sm bg-brand-cyan text-brand-navy px-2 py-1 rounded-full animate-pulse">Selected</span>}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed text-justify">
                    {car.keyFeature}
                  </p>

                  <ul className="space-y-3 mt-6">
                    {car.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-6 h-6 text-brand-cyan shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
