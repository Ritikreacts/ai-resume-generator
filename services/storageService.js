import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER_DETAILS: 'user_details',
  LAST_RESUME: 'last_resume',
  LAST_RESUME_TEXT: 'last_resume_text',
  LAST_GENERATED_DATE: 'last_generated_date',
};

export const storageService = {
  // User Details
  async saveUserDetails(userDetails) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DETAILS, JSON.stringify(userDetails));
    } catch (error) {
      console.error('Error saving user details:', error);
      throw error;
    }
  },

  async getUserDetails() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_DETAILS);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting user details:', error);
      return null;
    }
  },

  // Resume Data
  async saveLastResume(resumeData) {
    try {
      const dataToSave = {
        formData: resumeData.formData,
        resumeText: resumeData.resumeText,
        generatedDate: new Date().toISOString(),
      };
      
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_RESUME, JSON.stringify(dataToSave));
    } catch (error) {
      console.error('Error saving last resume:', error);
      throw error;
    }
  },

  async getLastResume() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.LAST_RESUME);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting last resume:', error);
      return null;
    }
  },

  async hasStoredData() {
    try {
      const userDetails = await this.getUserDetails();
      const lastResume = await this.getLastResume();
      return !!(userDetails || lastResume);
    } catch (error) {
      console.error('Error checking stored data:', error);
      return false;
    }
  },

  async clearAllData() {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER_DETAILS,
        STORAGE_KEYS.LAST_RESUME,
        STORAGE_KEYS.LAST_RESUME_TEXT,
        STORAGE_KEYS.LAST_GENERATED_DATE,
      ]);
    } catch (error) {
      console.error('Error clearing data:', error);
      throw error;
    }
  },

  async clearUserDetails() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER_DETAILS);
    } catch (error) {
      console.error('Error clearing user details:', error);
      throw error;
    }
  },

  async clearLastResume() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.LAST_RESUME);
    } catch (error) {
      console.error('Error clearing last resume:', error);
      throw error;
    }
  },
};

export default storageService;
