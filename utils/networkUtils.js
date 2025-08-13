let NetInfo;

// Try to import NetInfo, but handle the case where it's not available
try {
  NetInfo = require('@react-native-community/netinfo').default;
} catch (error) {
  console.warn('NetInfo not available:', error.message);
  NetInfo = null;
}

export const networkUtils = {
  async checkInternetConnection() {
    try {
      // If NetInfo is not available, assume we're online
      if (!NetInfo) {
        console.warn('NetInfo not available, assuming online');
        return true;
      }
      
      const state = await NetInfo.fetch();
      return state.isConnected && state.isInternetReachable;
    } catch (error) {
      console.error('Error checking internet connection:', error);
      // Fallback to assuming we're online if there's an error
      return true;
    }
  },

  async isOnline() {
    return await this.checkInternetConnection();
  },

  getOfflineMessage() {
    return 'No internet connection. Please check your network settings and try again.';
  },

  getApiErrorMessage(error) {
    if (!error) return 'An unknown error occurred.';
    
    if (error.message?.includes('Network request failed')) {
      return 'Network error. Please check your internet connection.';
    }
    
    if (error.message?.includes('GEMINI_API_KEY')) {
      return 'API key not configured. Please add your Gemini API key.';
    }
    
    if (error.message?.includes('Gemini request failed')) {
      return 'AI service temporarily unavailable. Please try again later.';
    }
    
    return error.message || 'An error occurred. Please try again.';
  },
};

export default networkUtils;
