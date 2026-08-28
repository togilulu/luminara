# Luminara APK Build Guide

## Prerequisites

- Android Studio 4.2+
- Android SDK 34
- Java JDK 11+
- Gradle 8.1+
- Node.js 18+
- npm/yarn

## Installation

### 1. Setup Android Environment

```bash
# Install Android SDK
echo 'export ANDROID_HOME=$HOME/Android/Sdk' >> ~/.bashrc
echo 'export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools' >> ~/.bashrc
source ~/.bashrc

# Accept SDK licenses
sdkmanager --licenses
```

### 2. Install Dependencies

```bash
cd mobile
npm install
# or
yarn install
```

### 3. Create Signing Key

#### For Development:
```bash
# Android Studio creates debug.keystore automatically
# Located at: ~/.android/debug.keystore
```

#### For Release:
```bash
cd android/app

keytool -genkey -v -keystore release.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias luminara-key \
  -storepass luminara123 \
  -keypass luminara123 \
  -dname "CN=Luminara, O=Language Learning, C=US"

cd ../..
```

## Build APK

### Debug APK (Development)

```bash
# Method 1: Using npm script
npm run android

# Method 2: Using gradle directly
cd android
./gradlew assembleDebug

# Output: android/app/build/outputs/apk/debug/app-debug.apk
```

### Release APK (Production)

```bash
# Method 1: Using npm script
npm run android:build-apk

# Method 2: Using gradle directly
cd android
./gradlew assembleRelease

# Output: android/app/build/outputs/apk/release/app-release.apk
```

### Android App Bundle (AAB) for Google Play

```bash
npm run android:build-aab

# Output: android/app/build/outputs/bundle/release/app-release.aab
```

## Configuration

### Environment Variables

Create `.env` file in mobile directory:

```env
API_BASE_URL=https://api.luminara.com
AI_SERVICE_URL=https://ai.luminara.com
FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY
FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
```

### Gradle Properties

Edit `android/gradle.properties`:

```properties
# Signing configuration
KEYSTORE_PASSWORD=your_keystore_password
KEY_ALIAS=luminara-key
KEY_PASSWORD=your_key_password
```

## Troubleshooting

### Build Fails: Gradle Version
```bash
./gradlew wrapper --gradle-version 8.1.1
```

### Build Fails: Memory Issues
```bash
# Increase Gradle heap size in gradle.properties
org.gradle.jvmargs=-Xmx4096m
```

### Build Fails: Dependency Issues
```bash
cd android
./gradlew clean
./gradlew assembleRelease --refresh-dependencies
```

### React Native Metro Bundler Error
```bash
# Clear metro bundler cache
npm start -- --reset-cache
```

## Installation on Device

### Using adb (Android Debug Bridge)

```bash
# Install debug APK
adb install android/app/build/outputs/apk/debug/app-debug.apk

# Install release APK
adb install android/app/build/outputs/apk/release/app-release.apk

# List connected devices
adb devices

# Run app
adb shell am start -n com.luminara/.MainActivity
```

### Manual Installation
1. Transfer APK to device via USB or cloud storage
2. Open file manager on device
3. Tap APK file
4. Grant permissions when prompted
5. Tap "Install"

## Testing APK

### Basic Testing
```bash
# Launch app
adb shell am start -n com.luminara/.MainActivity

# View logs
adb logcat | grep luminara

# Clear app data
adb shell pm clear com.luminara
```

### Performance Testing
```bash
# Profile CPU usage
adb shell am profile start --sampling 1000 com.luminara
adb shell am profile stop com.luminara

# View memory
adb shell dumpsys meminfo com.luminara
```

## Publishing to Google Play

### Prepare for Release
1. Update version in `app.json` and `build.gradle`
2. Test APK thoroughly
3. Generate signed AAB bundle
4. Create screenshots and store listing
5. Complete app content rating questionnaire

### Upload to Play Console
1. Go to [Google Play Console](https://play.google.com/console)
2. Create new app or select existing
3. Upload AAB to "Production" track
4. Fill in release notes
5. Submit for review

## APK Specifications

- **Min SDK**: 21 (Android 5.0)
- **Target SDK**: 34 (Android 14)
- **Architecture**: arm64-v8a, armeabi-v7a
- **Size**: ~80-120 MB (uncompressed)
- **Supported Screens**: Phone, Tablet
- **Required Permissions**:
  - Internet
  - Camera (for speech recognition)
  - Microphone (for audio recording)
  - Storage (for offline content)
  - Location (optional, for analytics)

## Signing Certificate Info

```
Certificate:
  Owner: CN=Luminara, O=Language Learning, C=US
  Issuer: CN=Luminara, O=Language Learning, C=US
  Serial number: 2a3f9e4c1b2d3f4a
  Valid from: 2024-01-01 to 2047-05-17
  Certificate fingerprints:
    SHA1: XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX
    SHA256: XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX
```

## Security Best Practices

1. **Keep signing key safe**: Store `release.keystore` securely
2. **Don't commit secrets**: Add keystore to `.gitignore`
3. **Use environment variables**: Don't hardcode API keys
4. **Enable ProGuard**: Obfuscate release builds
5. **Regular updates**: Keep dependencies current
6. **Code signing**: Always sign release builds

## Additional Resources

- [React Native Android Docs](https://reactnative.dev/docs/android-setup)
- [Android Developer Docs](https://developer.android.com/docs)
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [Gradle Build Guide](https://gradle.org/guides/)

## Support

For issues or questions about APK building, please refer to:
- GitHub Issues: https://github.com/togilulu/luminara/issues
- Documentation: https://docs.luminara.com
- Email: support@luminara.com
