import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import NameInputScreen from '../screens/NameInputScreen';
import ContactInfoScreen from '../screens/ContactInfoScreen';
import ExperienceScreen from '../screens/ExperienceScreen';
import EducationScreen from '../screens/EducationScreen';
import SkillsScreen from '../screens/SkillsScreen';
import CustomSectionsScreen from '../screens/CustomSectionsScreen';
import ReviewScreen from '../screens/ReviewScreen';
import AboutScreen from '../screens/AboutScreen';
import ResumeFormScreen from '../screens/ResumeFormScreen';
import PreviewScreen from '../screens/PreviewScreen';

export type RootStackParamList = {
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

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Splash"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4A90E2',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Splash" 
          component={SplashScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Welcome" 
          component={WelcomeScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="NameInput" 
          component={NameInputScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="ContactInfo" 
          component={ContactInfoScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Experience" 
          component={ExperienceScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Education" 
          component={EducationScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Skills" 
          component={SkillsScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="CustomSections" 
          component={CustomSectionsScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Review" 
          component={ReviewScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="About" 
          component={AboutScreen} 
          options={{ title: 'About' }}
        />
        <Stack.Screen 
          name="ResumeForm" 
          component={ResumeFormScreen} 
          options={{ title: 'Create Resume' }}
        />
        <Stack.Screen 
          name="Preview" 
          component={PreviewScreen} 
          options={{ title: 'Resume Preview' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;


