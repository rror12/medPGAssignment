import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-brand-navy">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div>
            <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
            <p className="text-gray-400 mb-10">We're here to answer any questions you may have about Nexara Motors.</p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-brand-cyan/20 p-3 rounded-full text-brand-cyan">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Corporate Headquarters</h4>
                  <p className="text-gray-400">Nexara Tower, Tech Park Road<br/>Cyber City, Bengaluru 560001, India</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-brand-cyan/20 p-3 rounded-full text-brand-cyan">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Phone</h4>
                  <p className="text-gray-400">1800-NEXARA-01<br/>Mon-Sat, 9AM to 6PM</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-brand-cyan/20 p-3 rounded-full text-brand-cyan">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Email</h4>
                  <p className="text-gray-400">hello@nexaramotors.com<br/>support@nexaramotors.com</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 flex gap-4">
              {/* Social placeholders */}
              {[1, 2, 3, 4].map(i => (
                <a key={i} href="#" className="bg-gray-800 p-3 rounded-full text-gray-400 hover:bg-brand-cyan hover:text-brand-navy transition">
                  <div className="w-5 h-5 rounded-sm bg-current"></div>
                </a>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-3xl overflow-hidden h-[400px] border border-gray-700 relative">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 opacity-50 p-8 text-center">
              <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <span>Interactive Map Placeholder<br/>(Requires API Key)</span>
            </div>
            {/* Map styling if using real map API would go here */}
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
