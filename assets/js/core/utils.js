/**
 * CAKE ECOMMERCE - Utilities (@cake-js)
 */

const Utils = {
  formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  },

  getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  },

  validatePincode(pincode) {
    // Mock delivery checker: 6-digit Indian pincode validation
    const pinRegex = /^[1-9][0-9]{5}$/;
    if (!pinRegex.test(pincode)) {
      return { valid: false, message: 'Please enter a valid 6-digit Pincode.' };
    }
    // Simulate non-serviceable pincode demo condition
    if (pincode === '999999') {
      return { valid: false, message: 'Sorry, delivery is currently unavailable for this pincode.' };
    }
    return { valid: true, message: 'Fresh express delivery available for this pincode!' };
  },

  debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
};

if (typeof window !== 'undefined') {
  window.Utils = Utils;
}
