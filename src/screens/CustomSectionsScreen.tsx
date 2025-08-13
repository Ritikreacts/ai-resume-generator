import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, Chip, Card } from 'react-native-paper';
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

type Props = NativeStackScreenProps<RootStackParamList, 'CustomSections'>;

interface CustomSection {
  id: string;
  title: string;
  content: string;
}

const CustomSectionsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { fullName, email, phone, experience, education, skills } = route.params;
  const [customSections, setCustomSections] = useState<CustomSection[]>([]);
  const [currentSection, setCurrentSection] = useState<Partial<CustomSection>>({
    title: '',
    content: '',
  });
  const [isAdding, setIsAdding] = useState(false);

  // Load saved custom sections data on mount
  useEffect(() => {
    loadSavedCustomSectionsData();
  }, []);

  const loadSavedCustomSectionsData = async () => {
    try {
      const savedUserDetails = await storageService.getUserDetails();
      if (savedUserDetails && savedUserDetails.customSections) {
        setCustomSections(savedUserDetails.customSections);
        console.log('Loaded saved custom sections data:', savedUserDetails.customSections);
      }
    } catch (error) {
      console.error('Error loading saved custom sections data:', error);
    }
  };

  const handleAddSection = async () => {
    if (!currentSection.title?.trim() || !currentSection.content?.trim()) {
      Alert.alert('Missing Information', 'Please fill in both the section title and content.');
      return;
    }

    const newSection: CustomSection = {
      id: Date.now().toString(),
      title: currentSection.title && currentSection.title.trim() ? currentSection.title.trim() : '',
      content: currentSection.content && currentSection.content.trim() ? currentSection.content.trim() : '',
    };

    const updatedCustomSections = [...customSections, newSection];
    setCustomSections(updatedCustomSections);
    
    // Save updated custom sections to storage
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        customSections: updatedCustomSections
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving custom sections data:', error);
    }

    setCurrentSection({
      title: '',
      content: '',
    });
    setIsAdding(false);
  };

  const handleRemoveSection = async (id: string) => {
    Alert.alert(
      'Remove Section',
      'Are you sure you want to remove this custom section?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            const updatedCustomSections = customSections.filter(section => section.id !== id);
            setCustomSections(updatedCustomSections);
            
            // Save updated custom sections to storage
            try {
              const existingData = await storageService.getUserDetails();
              const updatedData = {
                ...existingData,
                customSections: updatedCustomSections
              };
              await storageService.saveUserDetails(updatedData);
            } catch (error) {
              console.error('Error saving custom sections data:', error);
            }
          },
        },
      ]
    );
  };

  const handleNext = async () => {
    // Save custom sections data to storage before navigating
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        customSections: customSections
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving custom sections data:', error);
    }

    navigation.navigate('Review' as any, { 
      fullName, 
      email, 
      phone, 
      experience,
      education,
      skills,
      customSections
    });
  };

  const handleBack = () => {
    navigation.navigate('Skills' as any, { fullName, email, phone, experience, education });
  };

  const handleSkip = async () => {
    // Save empty custom sections data to storage before navigating
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        customSections: []
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving custom sections data:', error);
    }

    navigation.navigate('Review' as any, { 
      fullName, 
      email, 
      phone, 
      experience,
      education,
      skills,
      customSections: []
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stepIndicator}>Step 6 of 7</Text>
        <Text style={styles.title}>Want to add custom sections?</Text>
        <Text style={styles.subtitle}>
          Add achievements, certifications, volunteer work, or any other relevant information
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {customSections.length > 0 && (
          <View style={styles.sectionsList}>
            <Text style={styles.sectionTitle}>Your Custom Sections</Text>
            {customSections.map((section, index) => (
              <Card key={section.id} style={styles.sectionCard}>
                <Card.Content>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitleText}>{section.title}</Text>
                    <Chip 
                      mode="outlined" 
                      onPress={() => handleRemoveSection(section.id)}
                      style={styles.removeChip}
                    >
                      Remove
                    </Chip>
                  </View>
                  <Text style={styles.sectionContent}>{section.content}</Text>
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
            {customSections.length === 0 ? 'Add Your First Custom Section' : 'Add Another Section'}
          </Button>
        ) : (
          <Card style={styles.addSectionCard}>
            <Card.Content>
              <Text style={styles.addSectionTitle}>Add Custom Section</Text>
              
              <TextInput
                mode="outlined"
                label="Section Title"
                value={currentSection.title}
                onChangeText={(text) => setCurrentSection({...currentSection, title: text})}
                style={styles.input}
                placeholder="e.g., Achievements, Certifications, Volunteer Work"
              />

              <TextInput
                mode="outlined"
                label="Section Content"
                value={currentSection.content}
                onChangeText={(text) => setCurrentSection({...currentSection, content: text})}
                multiline
                numberOfLines={4}
                style={styles.input}
                placeholder="Describe your achievements, certifications, or other relevant information. Be specific and use action verbs."
              />

              <View style={styles.addSectionButtons}>
                <Button 
                  mode="contained" 
                  onPress={handleAddSection}
                  style={styles.saveButton}
                >
                  Save Section
                </Button>
                <Button 
                  mode="text" 
                  onPress={() => {
                    setIsAdding(false);
                    setCurrentSection({
                      title: '',
                      content: '',
                    });
                  }}
                >
                  Cancel
                </Button>
              </View>
            </Card.Content>
          </Card>
        )}

        {customSections.length === 0 && !isAdding && (
          <Card style={styles.emptyStateCard}>
            <Card.Content style={styles.emptyStateContent}>
              <Text style={styles.emptyStateIcon}>✨</Text>
              <Text style={styles.emptyStateTitle}>No custom sections added</Text>
              <Text style={styles.emptyStateText}>
                Custom sections can help your resume stand out. Consider adding achievements, certifications, volunteer work, or other relevant information that showcases your unique qualifications.
              </Text>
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
  sectionsList: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  sectionCard: {
    marginBottom: 16,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitleText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
    flex: 1,
  },
  removeChip: {
    marginLeft: 8,
  },
  sectionContent: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
  },
  addButton: {
    marginBottom: 20,
    paddingVertical: 8,
  },
  addSectionCard: {
    marginBottom: 20,
    elevation: 2,
  },
  addSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
  },
  addSectionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  saveButton: {
    flex: 1,
    marginRight: 12,
  },
  emptyStateCard: {
    marginBottom: 20,
    elevation: 2,
  },
  emptyStateContent: {
    alignItems: 'center',
    padding: 20,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  buttonContainer: {
    padding: 20,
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

export default CustomSectionsScreen;
