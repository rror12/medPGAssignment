import React, { useState, useEffect, useRef } from 'react';
import { executeAction } from '../utils/actions';
import { useAppContext } from '../context/AppContext';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi there! I am your AI assistant for Nexara Motors. Ask me to compare models, show prices in different currencies, book a test drive, or find the perfect car for your needs!' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef(null);
  const contextSetters = useAppContext();

  // Listen for custom event from hero section
  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('open-ai-chat', handleOpenChat);
    return () => window.removeEventListener('open-ai-chat', handleOpenChat);
  }, []);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = { role: 'user', content: inputText };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Keep only last 10 messages for context, excluding the the current one we just added
      const recentMessages = [...messages.slice(-9), userMessage];

      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("API key is not configured. Please add VITE_GEMINI_API_KEY to your .env file.");
      }

      const systemPrompt = `You are the AI assistant for Nexara Motors website. 
When a user sends a query, respond ONLY with a valid JSON object (no markdown, no explanation).

The JSON must follow this exact structure:
{
  "action": "<one of: scroll_filter, compare, prefill_booking, highlight, currency_change, show_features, general>",
  "target_section": "<one of: hero, models, features, comparison, pricing, booking, contact>",
  "payload": {
    // action-specific data explained below
  },
  "message": "<friendly natural language reply to show the user, 1-3 sentences>"
}

ACTION TYPES AND THEIR PAYLOADS:

1. scroll_filter → filter the models grid
   payload: { "filters": { "type": "SUV|Electric|Sports|Hatchback|Sedan|all", "max_price_inr": number|null } }

2. compare → load cars into comparison table
   payload: { "models": ["model_name_1", "model_name_2"] }

3. prefill_booking → pre-fill the booking form
   payload: { "model": "model_name", "city": "city_name", "date": "YYYY-MM-DD" }

4. highlight → highlight a specific car card
   payload: { "model": "model_name", "reason": "short reason text" }

5. currency_change → change pricing currency
   payload: { "currency": "INR|USD|EUR" }

6. show_features → scroll to features and highlight one car's features
   payload: { "model": "model_name" }

7. general → just reply, scroll to most relevant section
   payload: {}

Car data for your reference:
- BMW X7: SUV, ₹1.3Cr, 7-seater, xDrive AWD, flagship
- Mercedes-Benz EQS: Electric Sedan, ₹1.6Cr, 850km range, hyperscreen
- Audi Q3: Compact SUV, ₹55L, quattro AWD, city use
- BMW M4 Competition: Sports Coupe, ₹1.53Cr, 0-100 in 3.5s, performance
- Mercedes-Benz A-Class: Hatchback, ₹46L, premium compact, 5-star safety
- Audi A8 L: Luxury Sedan, ₹1.35Cr, Executive rear seats

Always match user intent to the closest action. Be warm, helpful, and concise.`;

      const contents = recentMessages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: contents,
          systemInstruction: {
            role: "user",
            parts: [{ text: systemPrompt }]
          },
          generationConfig: {
            responseMimeType: "application/json",
            maxOutputTokens: 1000,
          }
        })
      });

      if (!response.ok) {
        throw new Error('API error');
      }

      const data = await response.json();
      
      let rawJson = data.candidates[0].content.parts[0].text;
      
      // Sometimes it wraps JSON in markdown block even when told not to
      if (rawJson.includes('```json')) {
        rawJson = rawJson.split('```json')[1].split('```')[0].trim();
      } else if (rawJson.includes('```')) {
        rawJson = rawJson.split('```')[1].split('```')[0].trim();
      }

      const parsedResponse = JSON.parse(rawJson);

      // Execute the action mapping to the UI state
      if (parsedResponse.action) {
        executeAction(parsedResponse.action, parsedResponse.payload || {}, contextSetters);
      }

      // Scroll to the target section
      if (parsedResponse.target_section) {
        const section = document.getElementById(parsedResponse.target_section);
        if (section) {
          setTimeout(() => {
            section.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      }

      // Add AI reply to chat
      setMessages(prev => [...prev, { role: 'assistant', content: parsedResponse.message }]);

    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl transition-all duration-300 ${
          isOpen ? 'bg-gray-800 text-white rotate-90 scale-90' : 'bg-brand-cyan text-brand-navy hover:scale-110'
        }`}
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[calc(100vw-3rem)] md:w-[380px] h-[500px] max-h-[calc(100vh-8rem)] bg-brand-navy border border-gray-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden origin-bottom-right animate-in slide-in-from-bottom-5 fade-in zoom-in-95 duration-200">
          
          <div className="bg-gray-800 p-4 border-b border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-cyan flex items-center justify-center text-brand-navy font-bold">
                AI
              </div>
              <div>
                <h3 className="font-bold text-white">Nexara Assistant</h3>
                <p className="text-xs text-brand-cyan">Always driving you forward</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
              >
                <div 
                  className={`p-3 rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-[#1e3a5f] text-white rounded-br-none' 
                      : 'bg-gray-800 text-gray-200 border border-gray-700 rounded-bl-none'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex flex-col mr-auto max-w-[85%] items-start">
                <div className="bg-gray-800 border border-gray-700 p-3 text-gray-400 rounded-2xl rounded-bl-none typing-dots">
                  Thinking
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-gray-800 border-t border-gray-700">
            <div className="relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything..."
                className="w-full bg-gray-900 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:border-brand-cyan resize-none"
                rows="1"
              />
              <button 
                onClick={handleSendMessage}
                disabled={isLoading || !inputText.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-brand-cyan disabled:text-gray-600 transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            <p className="text-[10px] text-center text-gray-500 mt-2">
              AI can make mistakes. Please verify important information.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
