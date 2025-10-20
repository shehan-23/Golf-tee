
# GolfTee Expo App ⛳

This is a custom [Expo](https://expo.dev) project for a modern golf app, featuring:

- Custom profile picture support (with global sync)
- Country code picker for phone numbers
- Modern green gradient tab bar and decorative header
- File-based navigation (Expo Router)
- OTP, registration, and settings flows


## Features

- **Profile Picture:**
   - Tap the profile image on the Edit Profile screen to view or change your picture. The Home screen header will update automatically.
- **Country Code Picker:**
   - All phone number fields use a dropdown with country flags and codes.
- **Custom Tab Bar:**
   - Modern pill-shaped, green gradient tab bar with Home, Settings, and Account.
- **Decorative Header:**
   - Home screen header features clipped decorative circles and a profile image.
- **Navigation Flow:**
   - Splash → Login → Register → OTP → OTP Success → Set Password → Password Success → Home
   - Tab navigation for Home, Settings, and Account

## Getting Started


1. Install dependencies

   ```bash
   npm install
   ```

   > For profile picture support, also run:
   ```bash
   npm install expo-image-picker
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo


You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Customization

- To change the country code list, edit `constants/countryCodes.ts`.
- To customize the tab bar or header, see `app/index.tsx`.
- Profile picture state is managed globally in `constants/ProfilePicContext.tsx`.


## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
