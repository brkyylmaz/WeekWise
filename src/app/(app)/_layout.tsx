/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable max-lines-per-function */
/* eslint-disable react/no-unstable-nested-components */
import messaging from '@react-native-firebase/messaging';
import { Redirect, SplashScreen, Tabs } from 'expo-router';
import React, { useCallback, useEffect } from 'react';
import Purchases from 'react-native-purchases';

import {
  Feed as FeedIcon,
  Settings as SettingsIcon,
  Style as StyleIcon,
} from '@/components/ui/icons';
import {
  consolelog,
  initRevenueCat,
  schedulePushNotification,
  useIsFirstTime,
  useSelectedTheme,
} from '@/lib';
import { initAll } from '@/lib/hooks/init';
import { initUser } from '@/lib/hooks/use-user';
export default function TabLayout() {
  const [isFirstTime, setIsFirstTime] = useIsFirstTime();
  const { setSelectedTheme } = useSelectedTheme();
  const hideSplash = useCallback(async () => {
    await SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    Purchases.addCustomerInfoUpdateListener((customerInfo) => {
      initRevenueCat();
    });

    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      await initUser();
      schedulePushNotification(remoteMessage);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    setIsFirstTime(false); // GEÇICI: Onboarding'i geç
    const initApp = async () => {
      consolelog('initApp', new Date().toISOString());
      setSelectedTheme('dark');
      await initAll();
      setTimeout(async () => {
        await hideSplash();
      }, 500);
    };

    initApp();
  }, []);

  if (isFirstTime) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Feed',
          tabBarIcon: ({ color }) => <FeedIcon color={color} />,

          tabBarButtonTestID: 'feed-tab',
        }}
      />

      <Tabs.Screen
        name="style"
        options={{
          title: 'Style',
          headerShown: false,
          tabBarIcon: ({ color }) => <StyleIcon color={color} />,
          tabBarButtonTestID: 'style-tab',
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          headerShown: false,
          tabBarIcon: ({ color }) => <SettingsIcon color={color} />,
          tabBarButtonTestID: 'settings-tab',
        }}
      />
    </Tabs>
  );
}
