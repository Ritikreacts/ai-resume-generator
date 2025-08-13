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

type Props = NativeStackScreenProps<RootStackParamList, 'Education'>;

interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  graduationYear: string;
  description: string;
}

const EducationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { fullName, email, phone, experience } = route.params;
  const [educationEntries, setEducationEntries] = useState<EducationEntry[]>([]);
  const [currentEducation, setCurrentEducation] = useState<Partial<EducationEntry>>({
    degree: '',
    institution: '',
    graduationYear: '',
    description: '',
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isAdding, setIsAdding] = useState(false);

  // Load saved education data on mount
  useEffect(() => {
    loadSavedEducationData();
  }, []);

  const loadSavedEducationData = async () => {
    try {
      const savedUserDetails = await storageService.getUserDetails();
      if (savedUserDetails && savedUserDetails.education) {
        setEducationEntries(savedUserDetails.education);
        console.log('Loaded saved education data:', savedUserDetails.education);
      }
    } catch (error) {
      console.error('Error loading saved education data:', error);
    }
  };

  const validateEducation = (edu: Partial<EducationEntry>) => {
    const newErrors: {[key: string]: string} = {};

    if (!edu.degree?.trim()) {
      newErrors.degree = 'Degree/Certification is required';
    }
    if (!edu.institution?.trim()) {
      newErrors.institution = 'Institution name is required';
    }
    if (!edu.graduationYear?.trim()) {
      newErrors.graduationYear = 'Graduation year is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddEducation = async () => {
    if (!validateEducation(currentEducation)) return;

    const newEducation: EducationEntry = {
      id: Date.now().toString(),
      degree: currentEducation.degree && currentEducation.degree.trim() ? currentEducation.degree.trim() : '',
      institution: currentEducation.institution && currentEducation.institution.trim() ? currentEducation.institution.trim() : '',
      graduationYear: currentEducation.graduationYear && currentEducation.graduationYear.trim() ? currentEducation.graduationYear.trim() : '',
      description: currentEducation.description && currentEducation.description.trim() ? currentEducation.description.trim() : '',
    };

    const updatedEducationEntries = [...educationEntries, newEducation];
    setEducationEntries(updatedEducationEntries);
    
    // Save updated education data to storage
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        education: updatedEducationEntries
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving education data:', error);
    }

    setCurrentEducation({
      degree: '',
      institution: '',
      graduationYear: '',
      description: '',
    });
    setErrors({});
    setIsAdding(false);
  };

  const handleRemoveEducation = async (id: string) => {
    Alert.alert(
      'Remove Education',
      'Are you sure you want to remove this education entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            const updatedEducationEntries = educationEntries.filter(edu => edu.id !== id);
            setEducationEntries(updatedEducationEntries);
            
            // Save updated education data to storage
            try {
              const existingData = await storageService.getUserDetails();
              const updatedData = {
                ...existingData,
                education: updatedEducationEntries
              };
              await storageService.saveUserDetails(updatedData);
            } catch (error) {
              console.error('Error saving education data:', error);
            }
          },
        },
      ]
    );
  };

  const handleNext = async () => {
    // Save education data to storage before navigating
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        education: educationEntries
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving education data:', error);
    }

    navigation.navigate('Skills' as any, { 
      fullName, 
      email, 
      phone, 
      experience,
      education: educationEntries
    });
  };

  const handleBack = () => {
    navigation.navigate('Experience' as any, { fullName, email, phone });
  };

  const handleSkip = async () => {
    // Save empty education data to storage before navigating
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        education: []
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving education data:', error);
    }

    navigation.navigate('Skills' as any, { 
      fullName, 
      email, 
      phone, 
      experience,
      education: []
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stepIndicator}>Step 4 of 7</Text>
        <Text style={styles.title}>What's your educational background?</Text>
        <Text style={styles.subtitle}>
          Add your degrees, certifications, and educational achievements
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {educationEntries.length > 0 && (
          <View style={styles.educationList}>
            <Text style={styles.sectionTitle}>Your Education</Text>
            {educationEntries.map((edu, index) => (
              <Card key={edu.id} style={styles.educationCard}>
                <Card.Content>
                  <View style={styles.educationHeader}>
                    <Text style={styles.degree}>{edu.degree}</Text>
                    <Chip 
                      mode="outlined" 
                      onPress={() => handleRemoveEducation(edu.id)}
                      style={styles.removeChip}
                    >
                      Remove
                    </Chip>
                  </View>
                  <Text style={styles.institution}>{edu.institution}</Text>
                  <Text style={styles.year}>{edu.graduationYear}</Text>
                  {edu.description && (
                    <Text style={styles.description}>{edu.description}</Text>
                  )}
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
            {educationEntries.length === 0 ? 'Add Your First Education' : 'Add Another Education'}
          </Button>
        ) : (
          <Card style={styles.addEducationCard}>
            <Card.Content>
              <Text style={styles.addEducationTitle}>Add Education</Text>
              
              <TextInput
                mode="outlined"
                label="Degree/Certification"
                value={currentEducation.degree}
                onChangeText={(text) => {
                  setCurrentEducation({...currentEducation, degree: text});
                  if (errors.degree) setErrors({...errors, degree: ''});
                }}
                style={styles.input}
                placeholder="e.g., Bachelor of Science in Computer Science"
                error={!!errors.degree}
              />
              <HelperText type="error" visible={!!errors.degree}>
                {errors.degree}
              </HelperText>

              <TextInput
                mode="outlined"
                label="Institution Name"
                value={currentEducation.institution}
                onChangeText={(text) => {
                  setCurrentEducation({...currentEducation, institution: text});
                  if (errors.institution) setErrors({...errors, institution: ''});
                }}
                style={styles.input}
                placeholder="e.g., University of Technology"
                error={!!errors.institution}
              />
              <HelperText type="error" visible={!!errors.institution}>
                {errors.institution}
              </HelperText>

              <TextInput
                mode="outlined"
                label="Graduation Year"
                value={currentEducation.graduationYear}
                onChangeText={(text) => {
                  setCurrentEducation({...currentEducation, graduationYear: text});
                  if (errors.graduationYear) setErrors({...errors, graduationYear: ''});
                }}
                style={styles.input}
                placeholder="e.g., 2023"
                error={!!errors.graduationYear}
              />
              <HelperText type="error" visible={!!errors.graduationYear}>
                {errors.graduationYear}
              </HelperText>

              <TextInput
                mode="outlined"
                label="Description (Optional)"
                value={currentEducation.description}
                onChangeText={(text) => {
                  setCurrentEducation({...currentEducation, description: text});
                }}
                multiline
                numberOfLines={3}
                style={styles.input}
                placeholder="e.g., Relevant coursework, honors, GPA, or special achievements"
              />

              <View style={styles.addEducationButtons}>
                <Button 
                  mode="contained" 
                  onPress={handleAddEducation}
                  style={styles.saveButton}
                >
                  Save Education
                </Button>
                <Button 
                  mode="text" 
                  onPress={() => {
                    setIsAdding(false);
                    setCurrentEducation({
                      degree: '',
                      institution: '',
                      graduationYear: '',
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
          disabled={educationEntries.length === 0}
        >
          Next
        </Button>
        
        {educationEntries.length === 0 && (
          <Button 
            mode="outlined" 
            onPress={handleSkip}
            style={styles.skipButton}
          >
            Skip (No Education)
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
  educationList: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  educationCard: {
    marginBottom: 16,
    elevation: 2,
  },
  educationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  degree: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
    flex: 1,
  },
  removeChip: {
    marginLeft: 8,
  },
  institution: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  year: {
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
  addEducationCard: {
    marginBottom: 20,
    elevation: 2,
  },
  addEducationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    marginBottom: 8,
  },
  addEducationButtons: {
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

export default EducationScreen;
