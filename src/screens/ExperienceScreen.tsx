import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, HelperText, Chip, Card } from 'react-native-paper';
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

type Props = NativeStackScreenProps<RootStackParamList, 'Experience'>;

interface WorkExperience {
  id: string;
  jobTitle: string;
  companyName: string;
  startDate: string;
  endDate: string;
  description: string;
}

const ExperienceScreen: React.FC<Props> = ({ navigation, route }) => {
  const { fullName, email, phone } = route.params;
  const [experiences, setExperiences] = useState<WorkExperience[]>([]);
  const [currentExperience, setCurrentExperience] = useState<Partial<WorkExperience>>({
    jobTitle: '',
    companyName: '',
    startDate: '',
    endDate: '',
    description: '',
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isAdding, setIsAdding] = useState(false);

  // Load saved experience data on mount
  useEffect(() => {
    loadSavedExperienceData();
  }, []);

  const loadSavedExperienceData = async () => {
    try {
      const savedUserDetails = await storageService.getUserDetails();
      if (savedUserDetails && savedUserDetails.experience) {
        setExperiences(savedUserDetails.experience);
        console.log('Loaded saved experience data:', savedUserDetails.experience);
      }
    } catch (error) {
      console.error('Error loading saved experience data:', error);
    }
  };

  const validateExperience = (exp: Partial<WorkExperience>) => {
    const newErrors: {[key: string]: string} = {};

    if (!exp.jobTitle?.trim()) {
      newErrors.jobTitle = 'Job title is required';
    }
    if (!exp.companyName?.trim()) {
      newErrors.companyName = 'Company name is required';
    }
    if (!exp.startDate?.trim()) {
      newErrors.startDate = 'Start date is required';
    }
    if (!exp.description?.trim()) {
      newErrors.description = 'Job description is required';
    } else if (exp.description && exp.description.trim().length < 30) {
      newErrors.description = 'Please provide more detailed job description (at least 30 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddExperience = async () => {
    if (!validateExperience(currentExperience)) return;

    const newExperience: WorkExperience = {
      id: Date.now().toString(),
      jobTitle: currentExperience.jobTitle && currentExperience.jobTitle.trim() ? currentExperience.jobTitle.trim() : '',
      companyName: currentExperience.companyName && currentExperience.companyName.trim() ? currentExperience.companyName.trim() : '',
      startDate: currentExperience.startDate && currentExperience.startDate.trim() ? currentExperience.startDate.trim() : '',
      endDate: currentExperience.endDate && currentExperience.endDate.trim() ? currentExperience.endDate.trim() : 'Present',
      description: currentExperience.description && currentExperience.description.trim() ? currentExperience.description.trim() : '',
    };

    const updatedExperiences = [...experiences, newExperience];
    setExperiences(updatedExperiences);
    
    // Save updated experiences to storage
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        experience: updatedExperiences
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving experience data:', error);
    }

    setCurrentExperience({
      jobTitle: '',
      companyName: '',
      startDate: '',
      endDate: '',
      description: '',
    });
    setErrors({});
    setIsAdding(false);
  };

  const handleRemoveExperience = async (id: string) => {
    Alert.alert(
      'Remove Experience',
      'Are you sure you want to remove this work experience?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            const updatedExperiences = experiences.filter(exp => exp.id !== id);
            setExperiences(updatedExperiences);
            
            // Save updated experiences to storage
            try {
              const existingData = await storageService.getUserDetails();
              const updatedData = {
                ...existingData,
                experience: updatedExperiences
              };
              await storageService.saveUserDetails(updatedData);
            } catch (error) {
              console.error('Error saving experience data:', error);
            }
          },
        },
      ]
    );
  };

  const handleNext = async () => {
    // Save experience data to storage before navigating
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        experience: experiences
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving experience data:', error);
    }

    navigation.navigate('Education' as any, { 
      fullName, 
      email, 
      phone, 
      experience: experiences 
    });
  };

  const handleBack = () => {
    navigation.navigate('ContactInfo' as any, { fullName });
  };

  const handleSkip = async () => {
    // Save empty experience data to storage before navigating
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        experience: []
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving experience data:', error);
    }

    navigation.navigate('Education' as any, { 
      fullName, 
      email, 
      phone, 
      experience: [] 
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stepIndicator}>Step 3 of 7</Text>
        <Text style={styles.title}>What's your work experience?</Text>
        <Text style={styles.subtitle}>
          Add your work history to showcase your professional background
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {experiences.length > 0 && (
          <View style={styles.experiencesList}>
            <Text style={styles.sectionTitle}>Your Work Experience</Text>
            {experiences.map((exp, index) => (
              <Card key={exp.id} style={styles.experienceCard}>
                <Card.Content>
                  <View style={styles.experienceHeader}>
                    <Text style={styles.jobTitle}>{exp.jobTitle}</Text>
                    <Chip 
                      mode="outlined" 
                      onPress={() => handleRemoveExperience(exp.id)}
                      style={styles.removeChip}
                    >
                      Remove
                    </Chip>
                  </View>
                  <Text style={styles.companyName}>{exp.companyName}</Text>
                  <Text style={styles.dates}>{exp.startDate} - {exp.endDate}</Text>
                  <Text style={styles.description}>{exp.description}</Text>
                </Card.Content>
              </Card>
            ))}
          </View>
        )}

        {!isAdding ? (
          <Button 
            mode="outlined" 
            onPress={() => setIsAdding(true)}
            style={styles.addButton}
            icon="plus"
          >
            {experiences.length === 0 ? 'Add Your First Experience' : 'Add Another Experience'}
          </Button>
        ) : (
          <Card style={styles.addExperienceCard}>
            <Card.Content>
              <Text style={styles.addExperienceTitle}>Add Work Experience</Text>
              
              <TextInput
                mode="outlined"
                label="Job Title"
                value={currentExperience.jobTitle}
                onChangeText={(text) => {
                  setCurrentExperience({...currentExperience, jobTitle: text});
                  if (errors.jobTitle) setErrors({...errors, jobTitle: ''});
                }}
                style={styles.input}
                placeholder="e.g., Software Developer"
                error={!!errors.jobTitle}
              />
              <HelperText type="error" visible={!!errors.jobTitle}>
                {errors.jobTitle}
              </HelperText>

              <TextInput
                mode="outlined"
                label="Company Name"
                value={currentExperience.companyName}
                onChangeText={(text) => {
                  setCurrentExperience({...currentExperience, companyName: text});
                  if (errors.companyName) setErrors({...errors, companyName: ''});
                }}
                style={styles.input}
                placeholder="e.g., Tech Company Inc."
                error={!!errors.companyName}
              />
              <HelperText type="error" visible={!!errors.companyName}>
                {errors.companyName}
              </HelperText>

              <View style={styles.dateRow}>
                <TextInput
                  mode="outlined"
                  label="Start Date"
                  value={currentExperience.startDate}
                  onChangeText={(text) => {
                    setCurrentExperience({...currentExperience, startDate: text});
                    if (errors.startDate) setErrors({...errors, startDate: ''});
                  }}
                  style={[styles.input, styles.dateInput]}
                  placeholder="e.g., Jan 2022"
                  error={!!errors.startDate}
                />
                <TextInput
                  mode="outlined"
                  label="End Date (or 'Present')"
                  value={currentExperience.endDate}
                  onChangeText={(text) => {
                    setCurrentExperience({...currentExperience, endDate: text});
                  }}
                  style={[styles.input, styles.dateInput]}
                  placeholder="e.g., Present"
                />
              </View>
              <HelperText type="error" visible={!!errors.startDate}>
                {errors.startDate}
              </HelperText>

              <TextInput
                mode="outlined"
                label="Job Description"
                value={currentExperience.description}
                onChangeText={(text) => {
                  setCurrentExperience({...currentExperience, description: text});
                  if (errors.description) setErrors({...errors, description: ''});
                }}
                multiline
                numberOfLines={4}
                style={styles.input}
                placeholder="Describe your responsibilities, achievements, and impact. Be specific and use action verbs."
                error={!!errors.description}
              />
              <HelperText type="error" visible={!!errors.description}>
                {errors.description}
              </HelperText>

              <View style={styles.addExperienceButtons}>
                <Button 
                  mode="contained" 
                  onPress={handleAddExperience}
                  style={styles.saveButton}
                >
                  Save Experience
                </Button>
                <Button 
                  mode="text" 
                  onPress={() => {
                    setIsAdding(false);
                    setCurrentExperience({
                      jobTitle: '',
                      companyName: '',
                      startDate: '',
                      endDate: '',
                      description: '',
                    });
                    setErrors({});
                  }}
                >
                  Cancel
                </Button>
              </View>
            </Card.Content>
          </Card>
        )}
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Button 
          mode="contained" 
          onPress={handleNext}
          style={styles.nextButton}
          contentStyle={styles.buttonContent}
          icon="arrow-right"
          disabled={experiences.length === 0}
        >
          Next
        </Button>
        
        {experiences.length === 0 && (
          <Button 
            mode="outlined" 
            onPress={handleSkip}
            style={styles.skipButton}
          >
            Skip (No Experience)
          </Button>
        )}
        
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
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 20,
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
    paddingHorizontal: 20,
  },
  experiencesList: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  experienceCard: {
    marginBottom: 16,
    elevation: 2,
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
    flex: 1,
  },
  removeChip: {
    marginLeft: 8,
  },
  companyName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  dates: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
  },
  addButton: {
    marginBottom: 20,
    paddingVertical: 8,
  },
  addExperienceCard: {
    marginBottom: 20,
    elevation: 2,
  },
  addExperienceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    marginBottom: 8,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dateInput: {
    flex: 1,
  },
  addExperienceButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  saveButton: {
    flex: 1,
    marginRight: 12,
  },
  buttonContainer: {
    padding: 20,
    gap: 12,
  },
  nextButton: {
    paddingVertical: 8,
  },
  skipButton: {
    paddingVertical: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  backButton: {
    paddingVertical: 8,
  },
});

export default ExperienceScreen;
