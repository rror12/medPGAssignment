import React, { createContext, useContext, useState, useRef } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currency, setCurrency] = useState('INR'); // INR, USD, EUR
  const [filters, setFilters] = useState({ type: 'all', maxPrice: null });
  const [compareModels, setCompareModels] = useState([]);
  const [highlightedModel, setHighlightedModel] = useState({ model: null, reason: null });
  const [bookingFormData, setBookingFormData] = useState({
    model: '',
    name: '',
    phone: '',
    city: '',
    date: '',
    message: ''
  });
  const [highlightedFeatureModel, setHighlightedFeatureModel] = useState(null);

  const value = {
    currency, setCurrency,
    filters, setFilters,
    compareModels, setCompareModels,
    highlightedModel, setHighlightedModel,
    bookingFormData, setBookingFormData,
    highlightedFeatureModel, setHighlightedFeatureModel
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
