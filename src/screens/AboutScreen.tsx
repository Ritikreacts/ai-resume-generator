import React from 'react';
import { ScrollView, StyleSheet, View, Linking } from 'react-native';
import { Text, Card, Button, Divider } from 'react-native-paper';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  About: undefined;
  ResumeForm: { prefillData?: any };
  Preview: { resumeText: string; formData: any };
};

type Props = NativeStackScreenProps<RootStackParamList, 'About'>;

const AboutScreen: React.FC<Props> = () => {
  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch(err => console.error('Error opening link:', err));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall" style={styles.title}>About AI Resume Generator</Text>
          <Text variant="bodyMedium" style={styles.description}>
            Create professional, AI-powered resumes in minutes. Our app uses advanced language models to help you craft compelling resumes that stand out to employers.
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>Features</Text>
          <View style={styles.featureList}>
            <Text style={styles.feature}>• AI-powered resume generation</Text>
            <Text style={styles.feature}>• Professional PDF export</Text>
            <Text style={styles.feature}>• Resume regeneration</Text>
            <Text style={styles.feature}>• Auto-save and data persistence</Text>
            <Text style={styles.feature}>• Form pre-filling</Text>
            <Text style={styles.feature}>• Share and download options</Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>How It Works</Text>
          <Text variant="bodyMedium" style={styles.step}>
            1. Fill in your details (name, experience, skills, etc.)
          </Text>
          <Text variant="bodyMedium" style={styles.step}>
            2. Our AI generates a professional resume
          </Text>
          <Text variant="bodyMedium" style={styles.step}>
            3. Preview, regenerate, or export as PDF
          </Text>
          <Text variant="bodyMedium" style={styles.step}>
            4. Share or save your resume
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>Technology</Text>
          <Text variant="bodyMedium" style={styles.tech}>
            • React Native for cross-platform development
          </Text>
          <Text variant="bodyMedium" style={styles.tech}>
            • Google Gemini AI for content generation
          </Text>
          <Text variant="bodyMedium" style={styles.tech}>
            • React Native Paper for UI components
          </Text>
          <Text variant="bodyMedium" style={styles.tech}>
            • AsyncStorage for data persistence
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>Credits</Text>
          <Text variant="bodyMedium" style={styles.credit}>
            Built with ❤️ using modern mobile development technologies
          </Text>
          <Divider style={styles.divider} />
          <Text variant="bodySmall" style={styles.version}>
            Version 1.0.0
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>Developer</Text>
          <Text variant="bodyMedium" style={styles.developerText}>
            Developed by{' '}
            <Text 
              style={styles.developerLink}
              onPress={() => handleOpenLink('https://www.linkedin.com/in/ritiksingh1/')}
            >
              Ritik Singh
            </Text>
          </Text>
          <Text variant="bodySmall" style={styles.developerSubtext}>
            Tap on the name to visit my LinkedIn profile
          </Text>
        </Card.Content>
      </Card>

      <View style={styles.buttonContainer}>
        <Button 
          mode="outlined" 
          onPress={() => handleOpenLink('https://ai.google.dev/')}
          style={styles.button}
        >
          Learn More About Gemini AI
        </Button>
        <Button 
          mode="outlined" 
          onPress={() => handleOpenLink('https://reactnative.dev/')}
          style={styles.button}
        >
          React Native
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  description: {
    textAlign: 'center',
    lineHeight: 22,
    color: '#666',
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#4A90E2',
  },
  featureList: {
    marginLeft: 8,
  },
  feature: {
    marginBottom: 8,
    fontSize: 16,
    color: '#333',
  },
  step: {
    marginBottom: 8,
    lineHeight: 20,
    color: '#333',
  },
  tech: {
    marginBottom: 8,
    fontSize: 16,
    color: '#333',
  },
  credit: {
    textAlign: 'center',
    marginBottom: 12,
    color: '#666',
  },
  divider: {
    marginVertical: 12,
  },
  version: {
    textAlign: 'center',
    color: '#999',
  },
  buttonContainer: {
    marginTop: 8,
  },
  button: {
    marginBottom: 12,
  },
  developerText: {
    textAlign: 'center',
    marginBottom: 4,
    color: '#333',
  },
  developerLink: {
    color: '#4A90E2',
    textDecorationLine: 'underline',
  },
  developerSubtext: {
    textAlign: 'center',
    color: '#999',
    marginTop: 4,
  },
});

export default AboutScreen;


