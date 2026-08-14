# MotionForge Studio — Offline Android Build

This project is designed so the studio UI/assets are bundled into the Android application.
After installation, the core studio does not require an internet connection.

## Build on a computer

Requirements:
- Node.js
- Android Studio + Android SDK
- Java/JDK supported by your installed Android Gradle Plugin

From this folder:

```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```

Then in Android Studio choose **Build > Build APK(s)**.

Or from a terminal after Android has been added:

```bash
npm run sync
npm run build:android
```

The generated debug APK will be under:
`android/app/build/outputs/apk/debug/`

## Important

The current package is the offline-capable application foundation. It deliberately does not require a hosted website at runtime.

The next production layer should replace the prototype export/lip-sync placeholders with native/offline implementations:
- native video rendering/export
- offline speech/audio analysis
- phoneme-to-mouth-shape lip-sync
- local project database
- Android file picker/import/export
- background rendering
- hardware-accelerated preview

Those components can then remain completely offline.
