import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, Button, Surface } from 'react-native-paper';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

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

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
  const handleStart = () => {
    navigation.navigate('NameInput' as any);
  };

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      bounces={true}
    >
      {/* Header Section with Background */}
      <View style={styles.headerBackground}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>AI</Text>
          </View>
          <Text style={styles.appName}>Resume Generator</Text>
          <Text style={styles.tagline}>Professional resumes powered by AI</Text>
        </View>
      </View>

      {/* Content Section */}
      <View style={styles.contentSection}>
        <Surface style={styles.welcomeCard} elevation={4}>
          <Text style={styles.welcomeTitle}>Ready to create your dream resume?</Text>
          <Text style={styles.welcomeSubtitle}>
            We'll guide you through a simple 7-step process to create a professional, 
            ATS-friendly resume that gets you noticed by recruiters.
          </Text>
        </Surface>

        {/* Features Grid */}
        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>What you'll get:</Text>
          
          <View style={styles.featuresGrid}>
            <Surface style={styles.featureCard} elevation={2}>
              <Text style={styles.featureIcon}>✨</Text>
              <Text style={styles.featureTitle}>Step-by-step guidance</Text>
              <Text style={styles.featureDesc}>Easy-to-follow process</Text>
            </Surface>

            <Surface style={styles.featureCard} elevation={2}>
              <Text style={styles.featureIcon}>📝</Text>
              <Text style={styles.featureTitle}>Structured input</Text>
              <Text style={styles.featureDesc}>Organized information collection</Text>
            </Surface>

            <Surface style={styles.featureCard} elevation={2}>
              <Text style={styles.featureIcon}>🤖</Text>
              <Text style={styles.featureTitle}>AI-powered content</Text>
              <Text style={styles.featureDesc}>Professional language & formatting</Text>
            </Surface>

            <Surface style={styles.featureCard} elevation={2}>
              <Text style={styles.featureIcon}>📄</Text>
              <Text style={styles.featureTitle}>PDF export</Text>
              <Text style={styles.featureDesc}>Ready-to-use format</Text>
            </Surface>
          </View>
        </View>

        {/* Stats Section */}
        <Surface style={styles.statsCard} elevation={3}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>7</Text>
              <Text style={styles.statLabel}>Simple Steps</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Minutes</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>100%</Text>
              <Text style={styles.statLabel}>Professional</Text>
            </View>
          </View>
        </Surface>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonSection}>
        <Button 
          mode="contained" 
          onPress={handleStart}
          style={styles.startButton}
          contentStyle={styles.buttonContent}
          icon="rocket-launch"
          labelStyle={styles.buttonLabel}
        >
          Get Started Now
        </Button>
        
        <Button 
          mode="outlined" 
          onPress={() => navigation.navigate('Home' as any)}
          style={styles.backButton}
          contentStyle={styles.buttonContent}
          icon="arrow-left"
        >
          Back to Home
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  headerBackground: {
    paddingTop: height * 0.06,
    paddingBottom: height * 0.05,
    paddingHorizontal: 24,
    alignItems: 'center',
    backgroundColor: '#667eea',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    fontWeight: '500',
  },
  contentSection: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 20,
  },
  welcomeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 22,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 14,
    lineHeight: 28,
  },
  welcomeSubtitle: {
    fontSize: 15,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '400',
  },
  featuresContainer: {
    marginBottom: 28,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 18,
    textAlign: 'center',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  featureCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    width: (width - 64) / 2 - 7,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    minHeight: 110,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  featureIcon: {
    fontSize: 28,
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 6,
  },
  featureDesc: {
    fontSize: 11,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 15,
  },
  statsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 22,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#667eea',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    height: 35,
    backgroundColor: '#e2e8f0',
  },
  buttonSection: {
    paddingHorizontal: 24,
    paddingBottom: height * 0.04,
    gap: 14,
  },
  startButton: {
    borderRadius: 14,
    backgroundColor: '#667eea',
    elevation: 6,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    marginBottom: 6,
  },
  buttonContent: {
    paddingVertical: 10,
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  backButton: {
    borderRadius: 14,
    borderColor: '#cbd5e1',
    borderWidth: 1.5,
    backgroundColor: '#ffffff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});

export default WelcomeScreen;
