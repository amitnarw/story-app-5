import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'Girlfriend Love: Pyar Ki Kahani',
  slug: 'girlfriend-love-pyar-ki-kahani',
  version: '6.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'hindikahaniya5',
  userInterfaceStyle: 'light',
  backgroundColor: '#F8F9FC',
  platforms: ['ios', 'android'],
  ios: {
    icon: './assets/images/icon.png',
    supportsTablet: true,
  },
  android: {
    versionCode: 6,
    adaptiveIcon: {
      backgroundColor: '#CAB8AA',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
    },
    predictiveBackGestureEnabled: false,
    package: 'love_story_games.love_story_app.love_stories.love_story_shayari.love_storRy',
  },
  web: {
    output: 'single',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    './plugins/with-release-build',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#F8F9FC',
        imageWidth: 96,
      },
    ],
    [
      'react-native-google-mobile-ads',
      {
        androidAppId: 'ca-app-pub-9461789746935863~2777629973',
        iosAppId: 'ca-app-pub-3940256099942544~1458002511',
      },
    ],
    [
      '@react-native-google-mobile-ads/facebook',
      {
        skAdNetworkItems: ['v9wttpbfk9.skadnetwork', 'n38lu8286q.skadnetwork'],
      },
    ],
    './plugins/with-disable-native-ad-validator',
    'expo-tracking-transparency',
    [
      'expo-audio',
      {
        // Playback only: never ask for the microphone.
        microphonePermission: false,
        recordAudioAndroid: false,
        enableBackgroundRecording: false,
        // In-app listening only; no foreground service or notification.
        enableBackgroundPlayback: false,
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    ads: {
      provider: 'admob',
      testMode: false,
      zones: {
        appOpen: 'ca-app-pub-9461789746935863/3260877521',
        interstitial: 'ca-app-pub-9461789746935863/9283360393',
        banner: 'ca-app-pub-9461789746935863/7492036073',
        native: 'ca-app-pub-9461789746935863/1588687297',
        rewarded: 'ca-app-pub-9461789746935863/4278445729',
      },
      interstitialCapPerSession: 3,
      interstitialOnFirstOpen: false,
    },
  },
};

export default config;
