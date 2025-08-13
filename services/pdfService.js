import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';

function convertMarkdownToHTML(markdownText) {
  // Enhanced markdown to HTML conversion for better resume formatting
  let html = markdownText
    // Headers
    .replace(/^### (.*$)/gim, '<h3 style="color: #4A90E2; margin-top: 25px; margin-bottom: 12px; font-size: 18px; font-weight: bold; border-bottom: 1px solid #4A90E2; padding-bottom: 5px;">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 style="color: #4A90E2; margin-top: 30px; margin-bottom: 15px; font-size: 22px; font-weight: bold; border-bottom: 2px solid #4A90E2; padding-bottom: 8px;">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 style="color: #4A90E2; margin-top: 0; margin-bottom: 25px; font-size: 28px; font-weight: bold; text-align: center; border-bottom: 3px solid #4A90E2; padding-bottom: 15px;">$1</h1>')
    // Bold text
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color: #2c3e50;">$1</strong>')
    // Italic text
    .replace(/\*(.*?)\*/g, '<em style="color: #34495e;">$1</em>')
    // Line breaks
    .replace(/\n/g, '<br>')
    // Lists - improved formatting
    .replace(/^\- (.*$)/gim, '<li style="margin-bottom: 8px; line-height: 1.4; color: #2c3e50;">$1</li>')
    .replace(/(<li.*<\/li>)/s, '<ul style="margin: 12px 0; padding-left: 20px; list-style-type: disc;">$1</ul>');

  return html;
}

function createResumeHTML(resumeText) {
  const htmlContent = convertMarkdownToHTML(resumeText);
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Professional Resume</title>
      <style>
        @page {
          margin: 0.5in;
          size: A4;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #2c3e50;
          margin: 0;
          padding: 0;
          background-color: white;
          font-size: 12px;
        }
        
        .resume-container {
          max-width: 100%;
          margin: 0 auto;
          background-color: white;
          padding: 30px;
          box-shadow: 0 0 20px rgba(0,0,0,0.1);
          border-radius: 8px;
        }
        
        .header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 3px solid #4A90E2;
        }
        
        .contact-info {
          text-align: center;
          margin-bottom: 25px;
          font-size: 14px;
          color: #34495e;
          line-height: 1.8;
        }
        
        .section {
          margin-bottom: 25px;
          page-break-inside: avoid;
        }
        
        .section-title {
          color: #4A90E2;
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 15px;
          border-bottom: 2px solid #4A90E2;
          padding-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .content {
          margin-left: 0;
          padding-left: 0;
        }
        
        ul {
          margin: 12px 0;
          padding-left: 20px;
          list-style-type: disc;
        }
        
        li {
          margin-bottom: 8px;
          line-height: 1.4;
          color: #2c3e50;
        }
        
        strong {
          color: #2c3e50;
          font-weight: 600;
        }
        
        em {
          color: #34495e;
          font-style: italic;
        }
        
        .job-title {
          font-weight: bold;
          color: #4A90E2;
          font-size: 14px;
        }
        
        .company-info {
          color: #7f8c8d;
          font-size: 12px;
          margin-bottom: 8px;
        }
        
        .education-degree {
          font-weight: bold;
          color: #4A90E2;
          font-size: 14px;
        }
        
        .education-school {
          color: #7f8c8d;
          font-size: 12px;
          margin-bottom: 5px;
        }
        
        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 10px;
        }
        
        .skill-item {
          background-color: #f8f9fa;
          border: 1px solid #4A90E2;
          border-radius: 15px;
          padding: 5px 12px;
          font-size: 11px;
          color: #4A90E2;
          font-weight: 500;
        }
        
        @media print {
          body {
            font-size: 11px;
          }
          
          .resume-container {
            box-shadow: none;
            padding: 20px;
          }
        }
      </style>
    </head>
    <body>
      <div class="resume-container">
        <div class="header">
          <h1 style="color: #4A90E2; margin: 0; font-size: 32px; font-weight: bold;">Professional Resume</h1>
        </div>
        <div class="content">
          ${htmlContent}
        </div>
      </div>
    </body>
    </html>
  `;
}

export async function generatePDF(resumeText) {
  try {
    const htmlContent = createResumeHTML(resumeText);
    
    const options = {
      html: htmlContent,
      fileName: `Resume_${new Date().getTime()}`,
      directory: 'Documents',
      base64: false,
      height: 842, // A4 height in points
      width: 595,  // A4 width in points
    };

    const file = await RNHTMLtoPDF.convert(options);
    
    if (file.filePath) {
      return file.filePath;
    } else {
      throw new Error('PDF generation failed');
    }
  } catch (error) {
    console.error('PDF generation error:', error);
    throw error;
  }
}

export async function sharePDF(filePath) {
  try {
    const shareOptions = {
      title: 'Share Resume',
      message: 'Check out my resume!',
      url: `file://${filePath}`,
      type: 'application/pdf',
    };

    await Share.open(shareOptions);
  } catch (error) {
    console.error('Share error:', error);
    throw error;
  }
}

export async function savePDFToDownloads(filePath) {
  try {
    const downloadsPath = RNFS.DownloadDirectoryPath;
    const fileName = `Resume_${new Date().getTime()}.pdf`;
    const destinationPath = `${downloadsPath}/${fileName}`;
    
    await RNFS.copyFile(filePath, destinationPath);
    return destinationPath;
  } catch (error) {
    console.error('Save to downloads error:', error);
    throw error;
  }
}

export default {
  generatePDF,
  sharePDF,
  savePDFToDownloads,
};
