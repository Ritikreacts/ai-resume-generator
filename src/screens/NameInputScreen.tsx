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

type Props = NativeStackScreenProps<RootStackParamList, 'NameInput'>;

const NameInputScreen: React.FC<Props> = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadSavedName();
  }, []);

  const loadSavedName = async () => {
    try {
      const userDetails = await storageService.getUserDetails();
      if (userDetails && userDetails.fullName) {
        setFullName(userDetails.fullName);
      }
    } catch (error) {
      console.error('Error loading saved name:', error);
    }
  };

  const handleNext = async () => {
    if (!fullName || !fullName.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (fullName.trim().length < 2) {
      setError('Name must be at least 2 characters long');
      return;
    }

    // Save name to storage, merging with existing data
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        fullName: fullName.trim()
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving name:', error);
    }

    navigation.navigate('ContactInfo' as any, { fullName: fullName.trim() });
  };

  const handleBack = () => {
    navigation.navigate('Welcome' as any);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stepIndicator}>Step 1 of 7</Text>
        <Text style={styles.title}>What's your full name?</Text>
        <Text style={styles.subtitle}>
          This will be prominently displayed at the top of your resume
        </Text>
      </View>

      <View style={styles.content}>
        <TextInput
          mode="outlined"
          label="Full Name"
          value={fullName}
          onChangeText={(text) => {
            setFullName(text);
            if (error) setError('');
          }}
          autoCapitalize="words"
          style={styles.input}
          placeholder="e.g., John Smith"
          error={!!error}
          autoFocus
        />
        <HelperText type="error" visible={!!error}>
          {error}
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

export default NameInputScreen;
