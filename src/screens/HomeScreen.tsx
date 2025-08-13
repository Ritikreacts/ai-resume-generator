import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Alert, Dimensions } from 'react-native';
import { Text, Button, Card, IconButton, Surface } from 'react-native-paper';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { storageService } from '../../services/storageService';
import { networkUtils } from '../../utils/networkUtils';

const { width, height } = Dimensions.get('window');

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

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    checkStoredData();
    checkNetworkStatus();
  }, []);

  const checkNetworkStatus = () => {
    if (networkUtils) {
      networkUtils.checkInternetConnection().then((result) => {
        setIsOnline(result ?? true);
      });
    }
  };

  const checkStoredData = async () => {
    try {
      const hasData = await storageService.hasStoredData();
      // Just set loading to false, don't auto-navigate anywhere
      setIsLoading(false);
    } catch (error) {
      console.error('Error checking stored data:', error);
      setIsLoading(false);
    }
  };

  const handleStartWizard = () => {
    if (!isOnline && networkUtils) {
      Alert.alert('Offline Mode', networkUtils.getOfflineMessage());
      return;
    }
    navigation.navigate('Welcome' as any);
  };

  const handleCreateNew = () => {
    if (!isOnline && networkUtils) {
      Alert.alert('Offline Mode', networkUtils.getOfflineMessage());
      return;
    }
    navigation.navigate('ResumeForm' as any);
  };

  const handleAboutPress = () => {
    navigation.navigate('About' as any);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>AI</Text>
          </View>
        </View>
        <Text style={styles.title}>AI Resume Generator</Text>
        <Text style={styles.subtitle}>Create professional resumes with AI</Text>
      </View>

      {/* Offline Notice */}
      {!isOnline && networkUtils && (
        <Surface style={styles.offlineCard} elevation={2}>
          <View style={styles.offlineContent}>
            <IconButton icon="wifi-off" size={20} iconColor="#ef4444" />
            <Text style={styles.offlineText}>
              You're offline. Some features may be limited.
            </Text>
          </View>
        </Surface>
      )}

      {/* Main Content */}
      <View style={styles.content}>
        {/* Welcome Section */}
        <Surface style={styles.welcomeCard} elevation={3}>
          <Text style={styles.welcomeTitle}>Welcome to AI Resume Generator</Text>
          <Text style={styles.welcomeSubtitle}>
            Create professional, ATS-friendly resumes in minutes with our AI-powered tool
          </Text>
        </Surface>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <Button 
          mode="contained" 
          onPress={handleStartWizard}
          style={styles.primaryButton}
          contentStyle={styles.buttonContent}
          icon="star"
          labelStyle={styles.primaryButtonLabel}
        >
          Start Step-by-Step Wizard
        </Button>

        <Button 
          mode="outlined" 
          onPress={handleCreateNew}
          style={styles.secondaryButton}
          contentStyle={styles.buttonContent}
          icon="plus"
          labelStyle={styles.secondaryButtonLabel}
        >
          Quick Resume Form
        </Button>

        <Button 
          mode="text" 
          onPress={handleAboutPress}
          style={styles.tertiaryButton}
          icon="information"
          labelStyle={styles.tertiaryButtonLabel}
        >
          About App
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
    paddingHorizontal: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafafa',
  },
  loadingText: {
    fontSize: 18,
    color: '#6b7280',
    fontWeight: '500',
  },
  header: {
    alignItems: 'center',
    paddingTop: height * 0.08,
    paddingBottom: 40,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
  },
  logoText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 18,
    color: '#6b7280',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 24,
  },
  offlineCard: {
    backgroundColor: '#fef2f2',
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  offlineContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  offlineText: {
    color: '#dc2626',
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    paddingBottom: 0,
  },
  welcomeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 28,
    marginBottom: 0,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 32,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '400',
  },
  buttonContainer: {
    paddingBottom: height * 0.05,
    gap: 16,
    marginTop: 0,
  },
  primaryButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  buttonContent: {
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  primaryButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  secondaryButton: {
    borderRadius: 16,
    borderColor: '#d1d5db',
    borderWidth: 2,
    backgroundColor: '#ffffff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  secondaryButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    letterSpacing: 0.3,
  },
  tertiaryButton: {
    borderRadius: 12,
  },
  tertiaryButtonLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#6b7280',
    letterSpacing: 0.2,
  },
});

export default HomeScreen;


