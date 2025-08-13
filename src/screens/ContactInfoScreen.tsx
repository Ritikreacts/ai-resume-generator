import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, TextInput, Button, HelperText } from 'react-native-paper';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { storageService } from '../../services/storageService';

type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  Welcome: undefined;
  NameInput: undefined;
  ContactInfo: { fullName: string };
  Experience: { fullName: string; email: string; phone: string };
  Education: { fullName: string; email: string; phone: string; experience: any[] };
  Skills: { fullName: string; email: string; phone: string; experience: any[]; education: any[] };
  CustomSections: { fullName: string; email: string; phone: string; experience: any[]; education: any[]; skills: string[] };
  Review: { fullName: string; email: string; phone: string; experience: any[]; education: any[]; skills: string[]; customSections: any[] };
  About: undefined;
  ResumeForm: { prefillData?: any };
  Preview: { resumeText: string; formData: any };
};

type Props = NativeStackScreenProps<RootStackParamList, 'ContactInfo'>;

const ContactInfoScreen: React.FC<Props> = ({ navigation, route }) => {
  const { fullName } = route.params;
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');

  useEffect(() => {
    loadSavedContactInfo();
  }, []);

  const loadSavedContactInfo = async () => {
    try {
      const userDetails = await storageService.getUserDetails();
      if (userDetails) {
        if (userDetails.email) setEmail(userDetails.email);
        if (userDetails.phone) setPhone(userDetails.phone);
      }
    } catch (error) {
      console.error('Error loading saved contact info:', error);
    }
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    return phone && phone.trim().length >= 10;
  };

  const handleNext = async () => {
    let hasError = false;

    // Validate email
    if (!email || !email.trim()) {
      setEmailError('Please enter your email address');
      hasError = true;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      hasError = true;
    } else {
      setEmailError('');
    }

    // Validate phone
    if (!phone || !phone.trim()) {
      setPhoneError('Please enter your phone number');
      hasError = true;
    } else if (!validatePhone(phone)) {
      setPhoneError('Phone number must be at least 10 digits');
      hasError = true;
    } else {
      setPhoneError('');
    }

    if (hasError) return;

    // Save contact info to storage, merging with existing data
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        fullName, 
        email: email && email.trim() ? email.trim() : '', 
        phone: phone && phone.trim() ? phone.trim() : '' 
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving contact info:', error);
    }

    navigation.navigate('Experience' as any, { 
      fullName, 
      email: email && email.trim() ? email.trim() : '', 
      phone: phone && phone.trim() ? phone.trim() : '' 
    });
  };

  const handleBack = () => {
    navigation.navigate('NameInput' as any);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stepIndicator}>Step 2 of 7</Text>
        <Text style={styles.title}>How can employers reach you?</Text>
        <Text style={styles.subtitle}>
          Provide your contact information so potential employers can get in touch
        </Text>
      </View>

      <View style={styles.content}>
        <TextInput
          mode="outlined"
          label="Email Address"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (emailError) setEmailError('');
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
          placeholder="e.g., john.smith@email.com"
          error={!!emailError}
          autoFocus
        />
        <HelperText type="error" visible={!!emailError}>
          {emailError}
        </HelperText>

        <TextInput
          mode="outlined"
          label="Phone Number"
          value={phone}
          onChangeText={(text) => {
            setPhone(text);
            if (phoneError) setPhoneError('');
          }}
          keyboardType="phone-pad"
          style={styles.input}
          placeholder="e.g., +1 (555) 123-4567"
          error={!!phoneError}
        />
        <HelperText type="error" visible={!!phoneError}>
          {phoneError}
        </HelperText>
      </View>

      <View style={styles.buttonContainer}>
        <Button 
          mode="contained" 
          onPress={handleNext}
          style={styles.nextButton}
          contentStyle={styles.buttonContent}
          icon="arrow-right"
        >
          Next
        </Button>
        
        <Button 
          mode="text" 
          onPress={handleBack}
          style={styles.backButton}
          icon="arrow-left"
        >
          Back
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  stepIndicator: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '600',
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  input: {
    fontSize: 18,
    paddingVertical: 12,
    marginBottom: 8,
  },
  buttonContainer: {
    marginBottom: 40,
    gap: 12,
  },
  nextButton: {
    paddingVertical: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  backButton: {
    paddingVertical: 8,
  },
});

export default ContactInfoScreen;
