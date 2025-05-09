/* eslint-disable max-lines-per-function */
import type { ConfigContext, ExpoConfig } from '@expo/config';
import type { AppIconBadgeConfig } from 'app-icon-badge/types';

import { ClientEnv, Env } from './env';

const appIconBadgeConfig: AppIconBadgeConfig = {
  enabled: false,
  badges: [
    {
      text: Env.APP_ENV,
      type: 'banner',
      color: 'white',
    },
    {
      text: Env.VERSION.toString(),
      type: 'ribbon',
      color: 'white',
    },
  ],
};

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: Env.NAME,
  description: `${Env.NAME} Mobile App`,
  owner: Env.EXPO_ACCOUNT_OWNER,
  scheme: Env.SCHEME,
  slug: Env.SLUG,
  version: Env.VERSION.toString(),
  orientation: 'portrait',
  icon: Env.ICON,
  runtimeVersion: '0.0.1',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  updates: {
    fallbackToCacheTimeout: 0,
    url: 'https://u.expo.dev/552e30fb-0973-49a3-a72b-82fb5a09c6b5',
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    googleServicesFile: './GoogleService-Info.plist',
    buildNumber: '1',
    supportsTablet: false,
    bundleIdentifier: Env.BUNDLE_ID,
    config: {
      usesNonExemptEncryption: false, // Avoid the export compliance warning on the app store
    },
    infoPlist: {
      NSAppTransportSecurity: {
        NSAllowsArbitraryLoads: true,
        NSExceptionDomains: {
          localhost: {
            NSExceptionAllowsInsecureHTTPLoads: true,
          },
        },
      },
      UIBackgroundModes: ['remote-notification'],
      NSUserTrackingUsageDescription:
        'We request permission to track your activity across apps and websites to provide personalized content and enhance your shopping experience.',
    },
  },
  experiments: {
    typedRoutes: true,
  },
  android: {
    googleServicesFile: './google-services.json',
    adaptiveIcon: {
      foregroundImage: Env.ICON,
      backgroundColor: Env.ICONBG,
    },
    package: Env.PACKAGE,
  },
  web: {
    favicon: Env.ICON,
    bundler: 'metro',
  },
  plugins: [
    [
      'expo-splash-screen',
      {
        backgroundColor: Env.ICONBG,
        image: './assets/Splash.png',
        enableFullScreen: true,
        enableFullScreenImage_legacy: true,
      },
    ],
    '@react-native-firebase/app',
    [
      'expo-updates',
      {
        username: Env.EXPO_ACCOUNT_OWNER,
      },
    ],
    [
      'expo-media-library',
      {
        photosPermission:
          'Allow $(PRODUCT_NAME) to access your photos to discover fashion trends and find similar products.',
        savePhotosPermission:
          'Allow $(PRODUCT_NAME) to save photos to your device.',
        isAccessMediaLocationEnabled: true,
      },
    ],
    [
      'expo-camera',
      {
        cameraPermission:
          'Allow $(PRODUCT_NAME) to access your camera to discover and identify fashion trends in real-time',
      },
    ],
    [
      'expo-image-picker',
      {
        photosPermission:
          'Allow $(PRODUCT_NAME) to access your photos to discover fashion trends and find similar products.',
      },
    ],
    [
      'expo-font',
      {
        fonts: ['./assets/fonts/Inter.ttf', './assets/fonts/SF-Pro.ttf'],
      },
    ],
    [
      'expo-build-properties',
      {
        android: {
          kotlinVersion: '1.7.22', // this is for softinput package
        },
        ios: {
          useFrameworks: 'static',
          minimumOSVersion: '16.0',
        },
      },
    ],
    'expo-localization',
    'expo-router',
    ['app-icon-badge', appIconBadgeConfig],
    ['react-native-edge-to-edge'],
  ],
  extra: {
    ...ClientEnv,
    eas: {
      projectId: Env.EAS_PROJECT_ID,
    },
  },
});
