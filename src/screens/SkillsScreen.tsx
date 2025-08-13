import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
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

type Props = NativeStackScreenProps<RootStackParamList, 'Skills'>;

const SkillsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { fullName, email, phone, experience, education } = route.params;
  const [skills, setSkills] = useState<string[]>([]);
  const [currentSkill, setCurrentSkill] = useState('');

  // Load saved skills data on mount
  useEffect(() => {
    loadSavedSkillsData();
  }, []);

  const loadSavedSkillsData = async () => {
    try {
      const savedUserDetails = await storageService.getUserDetails();
      if (savedUserDetails && savedUserDetails.skills) {
        setSkills(savedUserDetails.skills);
        console.log('Loaded saved skills data:', savedUserDetails.skills);
      }
    } catch (error) {
      console.error('Error loading saved skills data:', error);
    }
  };

  const handleAddSkill = async () => {
    if (currentSkill && currentSkill.trim() && !skills.includes(currentSkill.trim())) {
      const updatedSkills = [...skills, currentSkill.trim()];
      setSkills(updatedSkills);
      setCurrentSkill('');
      
      // Save updated skills to storage
      try {
        const existingData = await storageService.getUserDetails();
        const updatedData = {
          ...existingData,
          skills: updatedSkills
        };
        await storageService.saveUserDetails(updatedData);
      } catch (error) {
        console.error('Error saving skills data:', error);
      }
    }
  };

  const handleRemoveSkill = async (skillToRemove: string) => {
    const updatedSkills = skills.filter(skill => skill !== skillToRemove);
    setSkills(updatedSkills);
    
    // Save updated skills to storage
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        skills: updatedSkills
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving skills data:', error);
    }
  };

  const handleNext = async () => {
    // Save skills data to storage before navigating
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        skills: skills
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving skills data:', error);
    }

    navigation.navigate('CustomSections' as any, { 
      fullName, 
      email, 
      phone, 
      experience,
      education,
      skills
    });
  };

  const handleBack = () => {
    navigation.navigate('Education' as any, { fullName, email, phone, experience });
  };

  const handleSkip = async () => {
    // Save empty skills data to storage before navigating
    try {
      const existingData = await storageService.getUserDetails();
      const updatedData = {
        ...existingData,
        skills: []
      };
      await storageService.saveUserDetails(updatedData);
    } catch (error) {
      console.error('Error saving skills data:', error);
    }

    navigation.navigate('CustomSections' as any, { 
      fullName, 
      email, 
      phone, 
      experience,
      education,
      skills: []
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stepIndicator}>Step 5 of 7</Text>
        <Text style={styles.title}>What skills do you have?</Text>
        <Text style={styles.subtitle}>
          Add your technical and soft skills to showcase your capabilities
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.addSkillCard}>
          <Card.Content>
            <Text style={styles.addSkillTitle}>Add a Skill</Text>
            <View style={styles.inputRow}>
              <TextInput
                mode="outlined"
                label="Skill"
                value={currentSkill}
                onChangeText={setCurrentSkill}
                style={styles.input}
                placeholder="e.g., React Native, Leadership, Project Management"
                onSubmitEditing={handleAddSkill}
                returnKeyType="done"
              />
              <Button 
                mode="contained" 
                onPress={handleAddSkill}
                style={styles.addButton}
                disabled={!currentSkill || !currentSkill.trim()}
              >
                Add Skill
              </Button>
            </View>
            <Text style={styles.helperText}>
              Press Enter or tap Add to add the skill
            </Text>
          </Card.Content>
        </Card>

        {skills.length > 0 && (
          <View style={styles.skillsList}>
            <Text style={styles.sectionTitle}>Your Skills</Text>
            <View style={styles.skillsContainer}>
              {skills.map((skill, index) => (
                <Chip 
                  key={index}
                  mode="outlined"
                  onPress={() => handleRemoveSkill(skill)}
                  style={styles.skillChip}
                  closeIcon="close"
                  onClose={() => handleRemoveSkill(skill)}
                >
                  {skill}
                </Chip>
              ))}
            </View>
          </View>
        )}

        {skills.length === 0 && (
          <Card style={styles.emptyStateCard}>
            <Card.Content style={styles.emptyStateContent}>
              <Text style={styles.emptyStateIcon}>💡</Text>
              <Text style={styles.emptyStateTitle}>No skills added yet</Text>
              <Text style={styles.emptyStateText}>
                Add your first skill above to get started. Include both technical skills (like programming languages, tools) and soft skills (like communication, leadership).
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
          disabled={skills.length === 0}
        >
          Next
        </Button>
        
        {skills.length === 0 && (
          <Button 
            mode="outlined" 
            onPress={handleSkip}
            style={styles.skipButton}
          >
            Skip (No Skills)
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
  addSkillCard: {
    marginBottom: 20,
    elevation: 2,
  },
  addSkillTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
  },
  addButton: {
    paddingHorizontal: 16,
  },
  helperText: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
  skillsList: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    marginBottom: 8,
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

export default SkillsScreen;
