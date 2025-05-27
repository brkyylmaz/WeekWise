/* eslint-disable tailwindcss/enforces-shorthand */
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';

import { ActivityIndicator, View } from '@/components/ui';
import { useIsFirstTime } from '@/lib/hooks';
import { scateSDKInit } from '@/lib/hooks/use-scate';
export default function Onboarding() {
  const [_, setIsFirstTime] = useIsFirstTime();
  const router = useRouter();

  useEffect(() => {
    scateSDKInit();

    return () => {
      console.log('cleanUp');
    };
  }, []);

  return (
    <View className="h-full flex-1 items-center justify-center">
      <ActivityIndicator />
    </View>
  );
}
