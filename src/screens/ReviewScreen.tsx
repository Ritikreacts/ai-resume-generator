import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Button, Card, Chip, Divider } from 'react-native-paper';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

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

type Props = NativeStackScreenProps<RootStackParamList, 'Review'>;

const ReviewScreen: React.FC<Props> = ({ navigation, route }) => {
  const { fullName, email, phone, experience, education, skills, customSections } = route.params;
  const [isGenerating, setIsGenerating] = useState(false);

  const handleEditSection = (section: string) => {
    switch (section) {
      case 'name':
        navigation.navigate('NameInput' as any);
        break;
      case 'contact':
        navigation.navigate('ContactInfo' as any, { fullName });
        break;
      case 'experience':
        navigation.navigate('Experience' as any, { fullName, email, phone });
        break;
      case 'education':
        navigation.navigate('Education' as any, { fullName, email, phone, experience });
        break;
      case 'skills':
        navigation.navigate('Skills' as any, { fullName, email, phone, experience, education });
        break;
      case 'custom':
        navigation.navigate('CustomSections' as any, { fullName, email, phone, experience, education, skills });
        break;
    }
  };

  const handleGenerateResume = async () => {
    setIsGenerating(true);
    
    try {
      // Prepare the form data for AI generation
      const formData = {
        fullName,
        email,
        phone,
        experience,
        education,
        skills,
        customSections,
      };

      // Navigate to the existing ResumeForm to use the AI generation
      navigation.navigate('ResumeForm' as any, { prefillData: formData });
    } catch (error) {
      Alert.alert('Error', 'Failed to generate resume. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBack = () => {
    navigation.navigate('CustomSections' as any, { fullName, email, phone, experience, education, skills });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stepIndicator}>Step 7 of 7</Text>
        <Text style={styles.title}>Review Your Information</Text>
        <Text style={styles.subtitle}>
          Review all the details before we generate your professional resume
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Personal Information */}
        <Card style={styles.sectionCard}>
          <Card.Content>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Personal Information</Text>
              <Button 
                mode="text" 
                onPress={() => handleEditSection('name')}
                icon="pencil"
                compact
              >
                Edit
              </Button>
            </View>
            <Text style={styles.name}>{fullName}</Text>
            <Text style={styles.contactInfo}>{email}</Text>
            <Text style={styles.contactInfo}>{phone}</Text>
          </Card.Content>
        </Card>

        {/* Work Experience */}
        <Card style={styles.sectionCard}>
          <Card.Content>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Work Experience</Text>
              <Button 
                mode="text" 
                onPress={() => handleEditSection('experience')}
                icon="pencil"
                compact
              >
                Edit
              </Button>
            </View>
            {experience.length > 0 ? (
              experience.map((exp, index) => (
                <View key={exp.id} style={styles.experienceItem}>
                  <Text style={styles.jobTitle}>{exp.jobTitle}</Text>
                  <Text style={styles.companyName}>{exp.companyName}</Text>
                  <Text style={styles.dates}>{exp.startDate} - {exp.endDate}</Text>
                  <Text style={styles.description}>{exp.description}</Text>
                  {index < experience.length - 1 && <Divider style={styles.divider} />}
                </View>
              ))
            ) : (
              <Text style={styles.noData}>No work experience added</Text>
            )}
          </Card.Content>
        </Card>

        {/* Education */}
        <Card style={styles.sectionCard}>
          <Card.Content>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Education</Text>
              <Button 
                mode="text" 
                onPress={() => handleEditSection('education')}
                icon="pencil"
                compact
              >
                Edit
              </Button>
            </View>
            {education.length > 0 ? (
              education.map((edu, index) => (
                <View key={edu.id} style={styles.educationItem}>
                  <Text style={styles.degree}>{edu.degree}</Text>
                  <Text style={styles.institution}>{edu.institution}</Text>
                  <Text style={styles.year}>{edu.graduationYear}</Text>
                  {edu.description && (
                    <Text style={styles.description}>{edu.description}</Text>
                  )}
                  {index < education.length - 1 && <Divider style={styles.divider} />}
                </View>
              ))
            ) : (
              <Text style={styles.noData}>No education added</Text>
            )}
          </Card.Content>
        </Card>

        {/* Skills */}
        <Card style={styles.sectionCard}>
          <Card.Content>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Skills</Text>
              <Button 
                mode="text" 
                onPress={() => handleEditSection('skills')}
                icon="pencil"
                compact
              >
                Edit
              </Button>
            </View>
            {skills.length > 0 ? (
              <View style={styles.skillsContainer}>
                {skills.map((skill, index) => (
                  <Chip key={index} mode="outlined" style={styles.skillChip}>
                    {skill}
                  </Chip>
                ))}
              </View>
            ) : (
              <Text style={styles.noData}>No skills added</Text>
            )}
          </Card.Content>
        </Card>

        {/* Custom Sections */}
        {customSections.length > 0 && (
          <Card style={styles.sectionCard}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Custom Sections</Text>
                <Button 
                  mode="text" 
                  onPress={() => handleEditSection('custom')}
                  icon="pencil"
                  compact
                >
                  Edit
                </Button>
              </View>
              {customSections.map((section, index) => (
                <View key={section.id} style={styles.customSectionItem}>
                  <Text style={styles.customSectionTitle}>{section.title}</Text>
                  <Text style={styles.description}>{section.content}</Text>
                  {index < customSections.length - 1 && <Divider style={styles.divider} />}
                </View>
              ))}
            </Card.Content>
          </Card>
        )}
      </ScrollView>

      <View style={styles.buttonContainer}>
        <Button 
          mode="contained" 
          onPress={handleGenerateResume}
          style={styles.generateButton}
          contentStyle={styles.buttonContent}
          icon="star"
          loading={isGenerating}
          disabled={isGenerating}
        >
          {isGenerating ? 'Generating...' : 'Generate Resume with AI'}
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
  sectionCard: {
    marginBottom: 16,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 8,
  },
  contactInfo: {
    fontSize: 16,
    color: '#34495e',
    marginBottom: 4,
  },
  experienceItem: {
    marginBottom: 16,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 4,
  },
  companyName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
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
  educationItem: {
    marginBottom: 16,
  },
  degree: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 4,
  },
  institution: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  year: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    marginBottom: 8,
  },
  customSectionItem: {
    marginBottom: 16,
  },
  customSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 8,
  },
  noData: {
    fontSize: 14,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
  divider: {
    marginVertical: 12,
  },
  buttonContainer: {
    padding: 20,
    gap: 12,
  },
  generateButton: {
    paddingVertical: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  backButton: {
    paddingVertical: 8,
  },
});

export default ReviewScreen;
