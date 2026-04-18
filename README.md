# Grepo - GitHub Repository Browser

A powerful React Native mobile application for browsing and searching GitHub repositories with offline persistence and smooth infinite scrolling.

## 🚀 Quick Start

### Prerequisites
- Node.js >= 22.11.0
- npm or yarn
- React Native CLI
- Android Studio or Xcode

### Installation

```bash
# Install dependencies
npm install

# Start Metro bundler
npm start

# In another terminal, run on Android
npm run android

# OR run on iOS
npm run ios
```

## 📋 Features

✨ Browse popular GitHub repositories  
🔍 Search repositories with debounced input  
♾️ Infinite scrolling pagination  
💾 Persistent data storage with AsyncStorage  
🔄 Automatic state restoration on app restart  
📊 Detailed repository information view  
⚡ Optimized performance for large lists  
🎯 Redux-based state management  
📱 Fully typed TypeScript implementation

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
├── screens/          # App screens (Home, Search, Details)
├── navigation/       # Navigation configuration
├── store/           # Redux store and slices
├── services/        # API services (GitHub API)
├── hooks/           # Custom React hooks
├── utils/           # Utility functions
└── types/           # TypeScript interfaces
```

## 🏗️ Architecture

- **State Management**: Redux Toolkit with two slices (repos, search)
- **Navigation**: React Navigation Stack Navigator
- **Storage**: AsyncStorage for persistence
- **API**: GitHub REST API v3
- **UI Components**: React Native core components only

## 📱 Screens

### Home Screen
- Popular repositories sorted by stars
- Infinite scrolling with pagination
- Search button to navigate to search screen

### Search Screen
- Search input with debounce (500ms)
- Real-time search results
- Clear search button
- Infinite scrolling

### Details Screen
- Comprehensive repository information
- Stars, forks, issues, language, size, dates
- Open on GitHub button
- Visit homepage button (if available)

## 🔌 API Integration

Uses GitHub REST API v3 search endpoint:
- Rate Limit: 10 requests/minute (unauthenticated)
- Pagination: 20 items per page
- Sorting: By stars (descending)

## 📊 Redux State Structure

```
store:
├── repos: {
│   ├── repos: Repository[]
│   ├── loading: boolean
│   ├── error: string | null
│   ├── page: number
│   └── hasMore: boolean
└── search: {
    ├── query: string
    ├── results: Repository[]
    ├── loading: boolean
    ├── error: string | null
    ├── page: number
    └── hasMore: boolean
}
```

## 📚 Documentation

For detailed documentation, see [README_DETAILED.md](./README_DETAILED.md) which includes:
- Complete architecture details
- Component documentation
- Redux design decisions
- Performance optimization techniques
- Troubleshooting guide
- Future enhancement suggestions

## 🛠️ Available Scripts

```bash
npm start         # Start Metro bundler
npm run android   # Run on Android
npm run ios       # Run on iOS
npm run lint      # Run ESLint
npm test          # Run tests
```

## 🎨 UI/UX Decisions

- **No third-party UI libraries**: Uses only React Native core components
- **Responsive layout**: Adapts to different screen sizes
- **Performance first**: Optimized FlatList with virtualization
- **Error handling**: User-friendly error messages with retry
- **Empty states**: Clear messaging for all states

## 💡 Key Technical Decisions

1. **Redux Toolkit**: Simplified Redux with less boilerplate
2. **AsyncStorage**: Simple key-value persistence layer
3. **Debounce**: Reduces API calls for search input
4. **FlatList Optimization**: Ensures smooth 60fps scrolling
5. **TypeScript Strict Mode**: Type-safe throughout the app

## 🐛 Troubleshooting

### App won't start?
```bash
# Clear all caches and reinstall
rm -rf node_modules
npm install
npm start -- --reset-cache
```

### Build errors?
```bash
# Android
cd android && ./gradlew clean && cd ..

# iOS
cd ios && pod install && cd ..
```

## 📝 Notes

- GitHub API has rate limiting for unauthenticated requests
- Initial load fetches popular repos (stars > 50,000)
- Search results are cached in AsyncStorage
- App state is automatically restored on restart

## 🚀 Performance

- Initial load: ~1-2 seconds
- Search response: ~500ms debounce + API time
- Smooth infinite scrolling with 20 items per page
- Optimized memory usage with FlatList virtualization

## 📄 License

MIT

---

**Happy coding! 🎉**

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
