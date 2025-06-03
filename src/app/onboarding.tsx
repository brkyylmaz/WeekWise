/* eslint-disable max-lines-per-function */
/* eslint-disable tailwindcss/enforces-shorthand */
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import ScateSDK from 'scatesdk-react';

import { ActivityIndicator, View } from '@/components/ui';
import { useIsFirstTime } from '@/lib/hooks';
export default function Onboarding() {
  const [_, setIsFirstTime] = useIsFirstTime();
  const router = useRouter();

  const assets = {
    pwimg:
      'https://i.pinimg.com/736x/01/5b/b0/015bb02d418c00899025609f3017a384.jpg',
    ob1: 'https://media.idownloadblog.com/wp-content/uploads/2024/09/iPhone-16-Black-wallpaper.jpeg',
    ob2: 'https://i.pinimg.com/736x/01/5b/b0/015bb02d418c00899025609f3017a384.jpg',
    ob3: 'https://uedukpxdxisynwigaywx.supabase.co/storage/v1/object/public/wallory-946488/collections/2.jpg',
  };

  const staticData = {
    type: 'basic',
    media: '',
    heading: '‎',
    buttonTitle: 'Continue',
    title: '‎',
    backgroundColor: '#ffffff',
    actionButtonColor1: '#050409',
    actionButtonColor2: '#050409',
    titleColor: '#000000',
    headingColor: '#000000',
    buttonTitleColor: '#ffffff',
  };

  const onboardingData = [
    {
      ...staticData,
      media: assets.ob1,
    },
    {
      ...staticData,
      media: assets.ob2,
    },
    {
      ...staticData,
      media: assets.ob3,
    },
    {
      ...staticData,
      type: 'paywall',
      media: assets.pwimg,
      title: 'Get Pro',
      heading:
        'Make it special, make it yours. \nComplete aesthetic packs: Widgets,\nwallpapers, icon packs, themes and more!',
      paidProducts: [
        {
          identifier: 'wallory_year',
          title: 'Annual',
          price: '$69.99',

          badgeText: '50% OFF',
          badgeUnselectedColor: '#FF2727',
          badgeTextColor: '#ffffff',
          badgeSelectedColor: '#FF2727',

          selectedBackgroundColor: '#2D2451',
          unselectedBackgroundColor: '#050409',
          unselectedBorderColor: '#050409',
          selectedBorderColor: '#AAA0D5',

          descriptionText: '$5.83/mo',
          descriptionTextColor: '#AAA0D5',

          titleColor: '#ffffff',
          priceColor: '#ffffff',
        },
        {
          identifier: 'wallory_week',
          title: 'Weekly',
          price: '$2.99',

          selectedBackgroundColor: '#2D2451',
          unselectedBackgroundColor: '#050409',
          unselectedBorderColor: '#050409',
          selectedBorderColor: '#AAA0D5',

          /*
          tagText: 'Tag2',
          tagTextColor: '#ffffff',
          tagUnselectedColor: '#587BF6',
          tagSelectedColor: '#058ed2',*/

          descriptionText: '11.96/mo',
          descriptionTextColor: '#AAA0D5',

          titleColor: '#ffffff',
          priceColor: '#ffffff',
        },
      ],
      selectedPaidProduct: 'wallory_year',
      termsOfUse:
        'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
      privacyPolicy: 'https://nanbisstudio.com/privacy-policy/?app=Wallory',
      footNote: 'Auto Renewable, Cancel Anytime',
      termsOfUseColor: '#000000',
      footNoteColor: '#000000',
      restoreButtonColor: '#000000',
      privacyPolicyColor: '#000000',
    },
  ];

  useEffect(() => {
    ScateSDK.ShowOnboarding(JSON.stringify(onboardingData));
  }, []);

  return (
    <View className="h-full flex-1 items-center justify-center">
      <ActivityIndicator />
    </View>
  );
}
