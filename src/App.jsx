import React from 'react';
import Hero from './components/Hero';
import Models from './components/Models';
import Features from './components/Features';
import Comparison from './components/Comparison';
import Pricing from './components/Pricing';
// import Booking from './components/Booking';
import Contact from './components/Contact';
import AIAssistant from './components/AIAssistant';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <div className="font-sans antialiased text-gray-200 bg-brand-navy min-h-screen">
        <header className="fixed top-0 w-full z-40 bg-brand-navy/80 backdrop-blur-md border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="font-bold text-2xl tracking-tighter">
              NEXARA<span className="text-brand-cyan">.</span>
            </div>
            <nav className="hidden md:flex gap-6 text-sm font-medium">
              <a href="#models" className="hover:text-brand-cyan transition">Models</a>
              <a href="#features" className="hover:text-brand-cyan transition">Features</a>
              <a href="#comparison" className="hover:text-brand-cyan transition">Compare</a>
              <a href="#pricing" className="hover:text-brand-cyan transition">Pricing</a>
            </nav>
          </div>
        </header>

        <main>
          <Hero />
          <Models />
          <Features />
          <Comparison />
          <Pricing />
        </main>

        <AIAssistant />

        <footer className="bg-[#050a14] py-8 text-center text-sm text-gray-500 border-t border-gray-900">
          <p>© {new Date().getFullYear()} Nexara Motors</p>
        </footer>
      </div>
    </AppProvider>
  );
}

export default App;
