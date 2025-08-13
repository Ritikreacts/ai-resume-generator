import { GEMINI_API_KEY } from '@env';

// Try to import networkUtils, but handle the case where it's not available
let networkUtils;
try {
  networkUtils = require('../utils/networkUtils').networkUtils;
} catch (error) {
  console.warn('networkUtils not available:', error.message);
  networkUtils = null;
}

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

function buildPrompt(formData) {
  const { fullName, email, phone, education, experience, skills } = formData || {};
  
  return `You are an expert resume writer. Create a professional, personalized resume using ONLY the provided user information. DO NOT use any placeholder text, generic examples, or template language.

IMPORTANT RULES:
- Use ONLY the actual information provided by the user
- DO NOT include placeholder text like "Company Name Needed" or "Dates of Employment Needed"
- DO NOT use generic examples or "e.g." statements
- Create specific, personalized achievements based on the user's experience
- If information is missing, omit that section rather than using placeholders
- Make the content compelling and professional

USER INFORMATION:
Name: ${fullName}
Email: ${email}
Phone: ${phone}

Education Details: ${education}

Work Experience Details: ${experience}

Skills: ${skills}

INSTRUCTIONS:
1. Create a professional resume with the following sections: Contact Information, Summary, Experience, Education, Skills
2. Use the actual user data provided above
3. Transform the user's experience into specific, measurable achievements
4. Write a compelling professional summary based on their background
5. Format in clean Markdown with proper headers (## for sections)
6. Use bullet points for achievements and skills
7. If any information is missing or unclear, either omit that section or make reasonable assumptions based on the provided context
8. Make the resume sound professional and personalized to this specific person

Generate the resume now:`;
}

export async function generateResumeText(formData) {
  // Check internet connection first if networkUtils is available
  if (networkUtils) {
    try {
      const isOnline = await networkUtils.isOnline();
      if (!isOnline) {
        throw new Error('No internet connection. Please check your network settings and try again.');
      }
    } catch (error) {
      console.warn('Could not check network status:', error.message);
      // Continue anyway, assume we're online
    }
  }

  if (!GEMINI_API_KEY) {
    throw new Error('Missing GEMINI_API_KEY. Add it to your .env file.');
  }

  const prompt = buildPrompt(formData);

  const body = {
    contents: [
      {
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 2048,
    },
  };

  const url = `${GEMINI_API_URL}?key=${encodeURIComponent(GEMINI_API_KEY)}`;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      const errorMessage = `Gemini request failed: ${res.status} ${res.statusText}`;
      console.error(errorMessage, errText);
      throw new Error(errorMessage);
    }

    const data = await res.json();
    
    // Check for API errors in response
    if (data.error) {
      throw new Error(`API Error: ${data.error.message || 'Unknown API error'}`);
    }

    // Gemini v1beta generateContent response -> candidates[0].content.parts[].text
    const candidate = data?.candidates?.[0];
    const parts = candidate?.content?.parts || [];
    const text = parts.map(p => p.text).filter(Boolean).join('\n');
    
    if (!text) {
      throw new Error('Gemini returned an empty response. Please try again.');
    }
    
    // Post-process the generated text to ensure quality
    const processedText = postProcessResumeText(text, formData);
    
    return processedText.trim();
  } catch (error) {
    // Enhance error messages for better user experience
    if (error.message.includes('Network request failed')) {
      throw new Error('Network error. Please check your internet connection and try again.');
    }
    
    if (error.message.includes('fetch')) {
      throw new Error('Connection error. Please check your internet connection and try again.');
    }
    
    // Use networkUtils error handling if available, otherwise use a simple fallback
    if (networkUtils) {
      throw new Error(networkUtils.getApiErrorMessage(error));
    } else {
      throw new Error(error.message || 'An error occurred. Please try again.');
    }
  }
}

function postProcessResumeText(text, formData) {
  // Remove any remaining placeholder text
  let processedText = text
    .replace(/Company Name Needed/g, '')
    .replace(/Dates of Employment Needed/g, '')
    .replace(/Quantifiable achievement \d+ showcasing impact/g, '')
    .replace(/Responsibility \d+/g, '')
    .replace(/\(e\.g\.,[^)]+\)/g, '')
    .replace(/\*\s*$/gm, '') // Remove empty bullet points
    .replace(/\n\s*\n\s*\n/g, '\n\n') // Remove excessive line breaks
    .trim();

  // Ensure contact information is included
  if (!processedText.includes('## Contact Information') && !processedText.includes('# Contact Information')) {
    const contactSection = `## Contact Information
${formData.fullName || ''}
${formData.email || ''}
${formData.phone || ''}

`;
    processedText = contactSection + processedText;
  }

  // Clean up any remaining template language
  processedText = processedText
    .replace(/Please generate the resume now:/g, '')
    .replace(/Generate the resume now:/g, '')
    .replace(/Generate the resume:/g, '');

  return processedText;
}

export default { generateResumeText };


