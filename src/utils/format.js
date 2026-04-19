export const formatPrice = (priceINR, currency) => {
  const rates = {
    INR: 1,
    USD: 0.012,
    EUR: 0.011
  };
  
  const convertedPrice = priceINR * (rates[currency] || 1);
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0
  }).format(convertedPrice);
};
