import React from 'react';
import { cars } from '../data/cars';
import { useAppContext } from '../context/AppContext';
import { formatPrice } from '../utils/format';

const Comparison = () => {
  const { compareModels, currency } = useAppContext();

  // Find the actual car objects based on the strings in compareModels array
  const comparedCars = compareModels
    .map(modelStr => cars.find(c => c.model.toLowerCase().includes(modelStr.toLowerCase())))
    .filter(Boolean); // remove any undefined

  return (
    <section id="comparison" className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold mb-10 text-center">Compare Models</h2>
      
      {comparedCars.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-16 text-center shadow-xl">
          <div className="text-6xl mb-6">⚖️</div>
          <h3 className="text-2xl font-semibold mb-4 text-gray-300">Compare up to 3 cars side-by-side</h3>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Ask the AI to compare models. For example: "Compare the Apex and the Volt" or "How does Terra compare against Zeno?"
          </p>
          <button 
            className="bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/30 px-6 py-3 rounded-full hover:bg-brand-cyan hover:text-brand-navy transition font-medium"
            onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))}
          >
            Ask AI to Compare
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto bg-gray-900 rounded-2xl border border-gray-800 shadow-xl">
          <table className="w-full min-w-[800px] text-left border-collapse">
            <thead>
              <tr>
                <th className="p-6 border-b border-gray-800 w-1/4 bg-gray-900/50">Feature</th>
                {comparedCars.map(car => (
                  <th key={car.id} className="p-6 border-b border-gray-800 w-1/4 text-xl font-bold bg-gray-800/30 text-brand-cyan">
                    {car.model}
                  </th>
                ))}
                {/* Empty columns to fill 4 total slots if comparing < 3 cars */}
                {Array.from({ length: 3 - comparedCars.length }).map((_, i) => (
                  <th key={`empty-${i}`} className="p-6 border-b border-gray-800 w-1/4 bg-gray-900/50"></th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              <tr>
                <td className="p-6 text-gray-400 font-medium bg-gray-900/50">Type</td>
                {comparedCars.map(car => <td key={car.id} className="p-6 font-semibold">{car.type}</td>)}
                {Array.from({ length: 3 - comparedCars.length }).map((_, i) => <td key={`empty1-${i}`} className="p-6"></td>)}
              </tr>
              <tr>
                <td className="p-6 text-gray-400 font-medium bg-gray-900/50">Price</td>
                {comparedCars.map(car => (
                  <td key={car.id} className="p-6 font-semibold text-white flash-price">
                    {formatPrice(car.priceINR, currency)}
                  </td>
                ))}
                {Array.from({ length: 3 - comparedCars.length }).map((_, i) => <td key={`empty2-${i}`} className="p-6"></td>)}
              </tr>
              <tr>
                <td className="p-6 text-gray-400 font-medium bg-gray-900/50">Engine / Range</td>
                {comparedCars.map(car => <td key={car.id} className="p-6">{car.engineRange}</td>)}
                {Array.from({ length: 3 - comparedCars.length }).map((_, i) => <td key={`empty3-${i}`} className="p-6"></td>)}
              </tr>
              <tr>
                <td className="p-6 text-gray-400 font-medium bg-gray-900/50">Seats</td>
                {comparedCars.map(car => <td key={car.id} className="p-6">{car.seats}</td>)}
                {Array.from({ length: 3 - comparedCars.length }).map((_, i) => <td key={`empty4-${i}`} className="p-6"></td>)}
              </tr>
              <tr>
                <td className="p-6 text-gray-400 font-medium bg-gray-900/50">0-100 kmph</td>
                {comparedCars.map(car => <td key={car.id} className="p-6">{car.acceleration}</td>)}
                {Array.from({ length: 3 - comparedCars.length }).map((_, i) => <td key={`empty5-${i}`} className="p-6"></td>)}
              </tr>
              <tr>
                <td className="p-6 text-gray-400 font-medium bg-gray-900/50">Key Feature</td>
                {comparedCars.map(car => (
                  <td key={car.id} className="p-6 text-brand-cyan">{car.keyFeature}</td>
                ))}
                {Array.from({ length: 3 - comparedCars.length }).map((_, i) => <td key={`empty6-${i}`} className="p-6"></td>)}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default Comparison;
