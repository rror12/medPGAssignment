import React, { useState } from 'react';
import { cars } from '../data/cars';
import { useAppContext } from '../context/AppContext';

const Booking = () => {
  const { bookingFormData, setBookingFormData } = useAppContext();
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
    setBookingFormData({ model: '', name: '', phone: '', city: '', date: '', message: '' });
  };

  const handleChange = (e) => {
    setBookingFormData({ ...bookingFormData, [e.target.name]: e.target.value });
  };

  return (
    <section id="booking" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Background visual flair */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-900/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-2">Book a Test Drive</h2>
          <p className="text-gray-400 mb-10">Experience the future of mobility firsthand.</p>

          {isSuccess && (
            <div className="bg-green-500/20 border border-green-500/50 text-green-400 p-4 rounded-lg mb-8 text-center animate-pulse">
              🎉 Booking successful! Our team will contact you shortly to confirm the details.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium">Select Model *</label>
                <select
                  name="model"
                  value={bookingFormData.model || ''}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-cyan transition"
                >
                  <option value="" disabled>Choose a model</option>
                  {cars.map(car => (
                    <option key={car.id} value={car.model}>{car.model}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium">Preferred Date *</label>
                <input
                  type="date"
                  name="date"
                  value={bookingFormData.date || ''}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-cyan transition style-date-picker"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={bookingFormData.name || ''}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-cyan transition"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={bookingFormData.phone || ''}
                  onChange={handleChange}
                  required
                  placeholder="+91 98765 43210"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-cyan transition"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm text-gray-400 font-medium">City *</label>
                <input
                  type="text"
                  name="city"
                  value={bookingFormData.city || ''}
                  onChange={handleChange}
                  required
                  placeholder="Mumbai"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-cyan transition"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm text-gray-400 font-medium">Message (Optional)</label>
                <textarea
                  name="message"
                  value={bookingFormData.message || ''}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Any specific requirements..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-cyan transition resize-none"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-cyan text-brand-navy py-4 rounded-lg font-bold text-lg hover:bg-brand-cyan/90 transition shadow-[0_0_15px_rgba(0,212,255,0.3)] mt-4"
            >
              Request Test Drive
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;
