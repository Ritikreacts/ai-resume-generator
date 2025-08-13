# AI Resume Generator

A modern, AI-powered mobile application built with React Native that helps users create professional, ATS-friendly resumes using Google's Gemini AI.

## ✨ Features

- **🤖 AI-Powered Resume Generation** - Uses Google Gemini AI for professional content
- **📱 Cross-Platform** - Built with React Native for Android and iOS
- **🎯 Step-by-Step Wizard** - Guided resume creation process
- **⚡ Quick Form Mode** - Fast single-page input option
- **📄 PDF Export** - Generate and download professional PDF resumes
- **💾 Auto-Save** - Your progress is automatically saved locally
- **🔄 Resume Regeneration** - Generate multiple versions with AI
- **📤 Share & Download** - Easy sharing and downloading options
- **🌐 Offline Support** - Works without internet for basic features

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **React Native CLI** or **Expo CLI**
- **Android Studio** (for Android development)
- **Android SDK** (API level 21 or higher)
- **Java Development Kit (JDK)** 11 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-resume-generator.git
   cd ai-resume-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install Android dependencies**
   ```bash
   npx react-native doctor
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```

### Running on Android

#### Option 1: Physical Android Device

1. **Enable Developer Options**
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
   - Go back to Settings → Developer Options
   - Enable "USB Debugging"

2. **Connect your device**
   ```bash
   # Check if device is detected
   adb devices
   ```

3. **Run the app**
   ```bash
   npx react-native run-android
   ```

#### Option 2: Android Emulator

1. **Open Android Studio**
   - Go to Tools → AVD Manager
   - Create a new virtual device
   - Start the emulator

2. **Run the app**
   ```bash
   npx react-native run-android
   ```

### Running on iOS (macOS only)

1. **Install iOS dependencies**
   ```bash
   cd ios && pod install && cd ..
   ```

2. **Run the app**
   ```bash
   npx react-native run-ios
   ```

## 🔧 Configuration

### Gemini API Setup

1. **Get API Key**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key to your `.env` file

2. **Environment Variables**
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

### App Configuration

- **Primary Color**: `#3b82f6` (Blue)
- **Secondary Color**: `#10b981` (Green)
- **Background**: `#fafafa` (Light Gray)

## 📱 App Structure

```
src/
├── components/          # Reusable UI components
├── screens/            # App screens
│   ├── HomeScreen      # Main landing page
│   ├── WelcomeScreen   # Wizard welcome
│   ├── NameInput       # Step 1: Name input
│   ├── ContactInfo     # Step 2: Contact details
│   ├── Experience      # Step 3: Work experience
│   ├── Education       # Step 4: Education
│   ├── Skills          # Step 5: Skills input
│   ├── CustomSections  # Step 6: Custom sections
│   ├── Review          # Step 7: Data review
│   ├── ResumeForm      # Quick form mode
│   ├── Preview         # Resume preview
│   └── About           # App information
├── navigation/         # Navigation configuration
├── services/           # API and business logic
├── storage/            # Local data persistence
├── utils/              # Utility functions
├── theme/              # App theming
└── types/              # TypeScript type definitions
```

## 🛠️ Development

### Available Scripts

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run tests
npm test

# Lint code
npm run lint

# Build APK (Android)
cd android && ./gradlew assembleRelease
```

### Code Style

- **TypeScript** for type safety
- **ESLint** for code quality
- **Prettier** for code formatting
- **React Native Paper** for UI components

## 📦 Dependencies

### Core Dependencies
- `react-native` - Mobile app framework
- `react-native-paper` - Material Design components
- `@react-navigation/native` - Navigation system
- `@react-native-async-storage/async-storage` - Local storage
- `react-native-vector-icons` - Icon library

### AI & Export
- `react-native-html-to-pdf` - PDF generation
- `react-native-share` - File sharing
- `react-native-fs` - File system operations

### Development
- `typescript` - Type safety
- `metro` - JavaScript bundler
- `jest` - Testing framework

## 🚨 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build errors**
   ```bash
   cd android && ./gradlew clean && cd ..
   npx react-native run-android
   ```

3. **iOS build errors**
   ```bash
   cd ios && pod deintegrate && pod install && cd ..
   ```

4. **API key not working**
   - Check `.env` file exists
   - Verify API key is correct
   - Ensure internet connection

### Performance Tips

- Use physical device for testing when possible
- Enable Hermes JavaScript engine
- Use release builds for performance testing

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Developed by [Ritik Singh](https://www.linkedin.com/in/ritiksingh1/)**

- LinkedIn: [@ritiksingh1](https://www.linkedin.com/in/ritiksingh1/)
- GitHub: [@yourusername](https://github.com/yourusername)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

If you encounter any issues or have questions:

- Create an issue on GitHub
- Check the troubleshooting section above
- Ensure all prerequisites are met

## 🔮 Future Features

- [ ] Resume templates
- [ ] Cover letter generation
- [ ] Resume scoring
- [ ] Job matching
- [ ] Cloud sync
- [ ] Multiple languages

---

**Made with ❤️ using React Native and Google Gemini AI**
