import React, { useMemo, useState, useEffect } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import { Button, Text, TextInput, ActivityIndicator, HelperText } from 'react-native-paper';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { generateResumeText } from '../../services/aiService';
import { storageService } from '../../services/storageService';

type RootStackParamList = {
  Home: undefined;
  About: undefined;
  ResumeForm: { prefillData?: any };
  Preview: { resumeText: string; formData: any };
};

type Props = NativeStackScreenProps<RootStackParamList, 'ResumeForm'>;

const ResumeFormScreen: React.FC<Props> = ({ navigation, route }) => {
  const { prefillData } = route.params || {};
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [education, setEducation] = useState('');
  const [experience, setExperience] = useState('');
  const [skills, setSkills] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Load saved user details on mount
  useEffect(() => {
    loadSavedUserDetails();
  }, []);

  // Auto-save user details as they type
  useEffect(() => {
    const saveUserDetails = async () => {
      if (fullName || email || phone || education || experience || skills) {
        try {
          await storageService.saveUserDetails({
            fullName,
            email,
            phone,
            education,
            experience,
            skills,
          });
        } catch (error) {
          console.error('Error auto-saving user details:', error);
        }
      }
    };

    // Debounce the save to avoid too many storage operations
    const timeoutId = setTimeout(saveUserDetails, 1000);
    return () => clearTimeout(timeoutId);
  }, [fullName, email, phone, education, experience, skills]);

  const loadSavedUserDetails = async () => {
    try {
      console.log('Loading saved user details...');
      
      // First check if we have prefill data from navigation
      if (prefillData) {
        console.log('Using prefill data:', prefillData);
        setFullName(prefillData.fullName || '');
        setEmail(prefillData.email || '');
        setPhone(prefillData.phone || '');
        setEducation(prefillData.education || '');
        setExperience(prefillData.experience || '');
        setSkills(prefillData.skills || '');
        return;
      }

      // Otherwise try to load from storage
      const savedUserDetails = await storageService.getUserDetails();
      console.log('Loaded from storage:', savedUserDetails);
      
      if (savedUserDetails) {
        setFullName(savedUserDetails.fullName || '');
        setEmail(savedUserDetails.email || '');
        setPhone(savedUserDetails.phone || '');
        setEducation(savedUserDetails.education || '');
        setExperience(savedUserDetails.experience || '');
        setSkills(savedUserDetails.skills || '');
        console.log('Form fields populated with saved data');
      } else {
        console.log('No saved user details found');
      }
    } catch (error) {
      console.error('Error loading saved user details:', error);
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!fullName || !fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!email || !email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!phone || !phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!education || !education.trim()) {
      newErrors.education = 'Education details are required';
    } else if (education && education.trim().length < 20) {
      newErrors.education = 'Please provide more detailed education information';
    }

    if (!experience || !experience.trim()) {
      newErrors.experience = 'Work experience is required';
    } else if (experience && experience.trim().length < 50) {
      newErrors.experience = 'Please provide more detailed work experience (at least 50 characters)';
    }

    if (!skills || !skills.trim()) {
      newErrors.skills = 'Skills are required';
    } else if (skills && skills.trim().length < 10) {
      newErrors.skills = 'Please provide more skills';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValid = useMemo(() => {
    return (
      fullName && fullName.trim().length > 0 &&
      email && email.trim().length > 0 &&
      /\S+@\S+\.\S+/.test(email) &&
      phone && phone.trim().length > 0 &&
      education && education.trim().length >= 20 &&
      experience && experience.trim().length >= 50 &&
      skills && skills.trim().length >= 10
    );
  }, [fullName, email, phone, education, experience, skills]);

  const onGeneratePress = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fix the errors in the form before generating your resume.');
      return;
    }
    
    setIsLoading(true);
    try {
      const formData = {
        fullName: fullName && fullName.trim() ? fullName.trim() : '',
        email: email && email.trim() ? email.trim() : '',
        phone: phone && phone.trim() ? phone.trim() : '',
        education: education && education.trim() ? education.trim() : '',
        experience: experience && experience.trim() ? experience.trim() : '',
        skills: skills && skills.trim() ? skills.trim() : '',
      };
      
      // Save user details for future use
      await storageService.saveUserDetails(formData);
      
      const resumeText = await generateResumeText(formData);
      
      // Save the generated resume
      await storageService.saveLastResume({
        formData,
        resumeText,
      });
      
      navigation.navigate('Preview' as any, { resumeText, formData });
    } catch (error) {
      console.error('Failed to generate resume:', error);
      Alert.alert('Error', 'Failed to generate resume. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text variant="headlineSmall" style={styles.title}>Create Your Resume</Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        Provide detailed information to generate a professional resume
      </Text>

      <TextInput
        mode="outlined"
        label="Full Name"
        value={fullName}
        onChangeText={(text) => {
          setFullName(text);
          if (errors.fullName) setErrors({...errors, fullName: ''});
        }}
        autoCapitalize="words"
        style={styles.input}
        error={!!errors.fullName}
      />
      <HelperText type="error" visible={!!errors.fullName}>
        {errors.fullName}
      </HelperText>

      <TextInput
        mode="outlined"
        label="Email"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          if (errors.email) setErrors({...errors, email: ''});
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
        error={!!errors.email}
      />
      <HelperText type="error" visible={!!errors.email}>
        {errors.email}
      </HelperText>

      <TextInput
        mode="outlined"
        label="Phone"
        value={phone}
        onChangeText={(text) => {
          setPhone(text);
          if (errors.phone) setErrors({...errors, phone: ''});
        }}
        keyboardType="phone-pad"
        style={styles.input}
        error={!!errors.phone}
      />
      <HelperText type="error" visible={!!errors.phone}>
        {errors.phone}
      </HelperText>

      <TextInput
        mode="outlined"
        label="Education"
        value={education}
        onChangeText={(text) => {
          setEducation(text);
          if (errors.education) setErrors({...errors, education: ''});
        }}
        multiline
        numberOfLines={4}
        style={styles.input}
        placeholder="e.g., Bachelor of Science in Computer Science, University of Technology, 2020-2024. Include degree, university, and graduation year."
        error={!!errors.education}
      />
      <HelperText type="error" visible={!!errors.education}>
        {errors.education}
      </HelperText>

      <TextInput
        mode="outlined"
        label="Work Experience"
        value={experience}
        onChangeText={(text) => {
          setExperience(text);
          if (errors.experience) setErrors({...errors, experience: ''});
        }}
        multiline
        numberOfLines={6}
        style={styles.input}
        placeholder="e.g., Software Developer at Tech Company (2022-2024). Developed web applications using React.js. Led a team of 3 developers. Improved application performance by 25%. Include job title, company, dates, and specific achievements."
        error={!!errors.experience}
      />
      <HelperText type="error" visible={!!errors.experience}>
        {errors.experience}
      </HelperText>

      <TextInput
        mode="outlined"
        label="Skills"
        value={skills}
        onChangeText={(text) => {
          setSkills(text);
          if (errors.skills) setErrors({...errors, skills: ''});
        }}
        multiline
        numberOfLines={4}
        style={styles.input}
        placeholder="e.g., React.js, JavaScript, Python, Node.js, Git, AWS, Docker, Agile methodologies"
        error={!!errors.skills}
      />
      <HelperText type="error" visible={!!errors.skills}>
        {errors.skills}
      </HelperText>

      <View style={styles.buttonRow}>
        <Button
          mode="contained"
          onPress={onGeneratePress}
          disabled={!isValid || isLoading}
          loading={isLoading}
          style={styles.generateButton}
        >
          {isLoading ? 'Generating...' : 'Generate Resume'}
        </Button>
      </View>

      <Text variant="bodySmall" style={styles.tip}>
        💡 Tip: Provide detailed information for better resume quality. Include specific achievements, metrics, and technologies used.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 8,
  },
  title: {
    marginBottom: 4,
    textAlign: 'center',
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  subtitle: {
    marginBottom: 20,
    textAlign: 'center',
    color: '#666',
  },
  input: {
    marginBottom: 4,
  },
  buttonRow: {
    marginTop: 20,
  },
  generateButton: {
    paddingVertical: 8,
  },
  tip: {
    marginTop: 16,
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
  },
});

export default ResumeFormScreen;


