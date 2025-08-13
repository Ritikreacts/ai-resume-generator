import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import { Text, Button } from 'react-native-paper';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { generateResumeText } from '../../services/aiService';
import { generatePDF, sharePDF, savePDFToDownloads } from '../../services/pdfService';
import { storageService } from '../../services/storageService';

type RootStackParamList = {
  Home: undefined;
  About: undefined;
  ResumeForm: { prefillData?: any };
  Preview: { resumeText: string; formData: any };
};

type Props = NativeStackScreenProps<RootStackParamList, 'Preview'>;

const PreviewScreen: React.FC<Props> = ({ route, navigation }) => {
  const { resumeText, formData } = route.params;
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [currentResumeText, setCurrentResumeText] = useState(resumeText);

  const handleRegenerate = async () => {
    if (!formData) {
      console.error('No form data available for regeneration');
      return;
    }

    setIsRegenerating(true);
    try {
      const newResumeText = await generateResumeText(formData);
      setCurrentResumeText(newResumeText);
      
      // Save the regenerated resume
      await storageService.saveLastResume({
        formData,
        resumeText: newResumeText,
      });
    } catch (error) {
      console.error('Failed to regenerate resume:', error);
      Alert.alert('Error', 'Failed to regenerate resume. Please try again.');
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      // Generate PDF
      const pdfPath = await generatePDF(currentResumeText);
      
      // Show options to user
      Alert.alert(
        'PDF Generated Successfully!',
        'What would you like to do with your resume?',
        [
          {
            text: 'Share',
            onPress: async () => {
              try {
                await sharePDF(pdfPath);
              } catch (error) {
                Alert.alert('Error', 'Failed to share PDF. Please try again.');
              }
            },
          },
          {
            text: 'Save to Downloads',
            onPress: async () => {
              try {
                const downloadPath = await savePDFToDownloads(pdfPath);
                Alert.alert('Success', `PDF saved to Downloads: ${downloadPath}`);
              } catch (error) {
                Alert.alert('Error', 'Failed to save PDF to Downloads. Please try again.');
              }
            },
          },
          {
            text: 'Cancel',
            style: 'cancel',
          },
        ]
      );
    } catch (error) {
      console.error('PDF export error:', error);
      Alert.alert('Error', 'Failed to generate PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text variant="headlineSmall" style={styles.title}>Resume Preview</Text>
        <Text style={styles.resumeText}>{currentResumeText}</Text>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <View style={styles.buttonRow}>
          <Button 
            mode="outlined" 
            onPress={handleRegenerate}
            loading={isRegenerating}
            disabled={isRegenerating || isExporting}
            style={styles.button}
          >
            {isRegenerating ? 'Regenerating...' : 'Regenerate'}
          </Button>
          <Button 
            mode="contained" 
            onPress={handleExportPDF}
            loading={isExporting}
            disabled={isRegenerating || isExporting}
            style={styles.button}
          >
            {isExporting ? 'Generating PDF...' : 'Export to PDF'}
          </Button>
        </View>
        <Button 
          mode="text" 
          onPress={() => navigation.navigate('Home')}
          style={styles.backButton}
        >
          Back to Home
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
  },
  resumeText: {
    lineHeight: 20,
    fontSize: 14,
  },
  buttonContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
  backButton: {
    marginTop: 8,
  },
});

export default PreviewScreen;
