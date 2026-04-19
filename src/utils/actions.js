export const executeAction = (action, payload, contextSetters) => {
  const {
    setCurrency,
    setFilters,
    setCompareModels,
    setHighlightedModel,
    setBookingFormData,
    setHighlightedFeatureModel
  } = contextSetters;

  // Reset highlights
  setHighlightedModel({ model: null, reason: null });
  setHighlightedFeatureModel(null);

  switch (action) {
    case 'scroll_filter':
      if (payload.filters) {
        setFilters({
          type: payload.filters.type?.toLowerCase() || 'all',
          maxPrice: payload.filters.max_price_inr
        });
      }
      break;
    
    case 'compare':
      if (payload.models && payload.models.length > 0) {
        setCompareModels(payload.models);
      }
      break;

    case 'prefill_booking':
      setBookingFormData(prev => ({
        ...prev,
        ...payload,
        model: payload.model || prev.model,
        city: payload.city || prev.city,
        date: payload.date || prev.date
      }));
      break;

    case 'highlight':
      if (payload.model) {
        setHighlightedModel({
          model: payload.model,
          reason: payload.reason || ''
        });
      }
      break;

    case 'currency_change':
      if (payload.currency) {
        setCurrency(payload.currency.toUpperCase());
      }
      break;
      
    case 'show_features':
      if (payload.model) {
        setHighlightedFeatureModel(payload.model);
      }
      break;

    case 'general':
      // Just message, no logic
      break;

    default:
      console.warn('Unknown action:', action);
  }
};
