/* eslint-disable react-hooks/rules-of-hooks */
import { Env } from '@env';
import analytics from '@react-native-firebase/analytics';
import { Adjust, AdjustConfig } from 'react-native-adjust';
import Purchases from 'react-native-purchases';
import { ScateSDK } from 'scatesdk-react';

import { consolelog } from './use-log';

export const initTracking = async () => {
  if (Env.ADJUST_KEY === 'aaa' || Env.SCATE_KEY === 'aaa') {
    return true;
  }
  try {
    const adjustConfig = new AdjustConfig(
      Env.ADJUST_KEY,
      AdjustConfig.EnvironmentProduction
    );
    Adjust.initSdk(adjustConfig);
    getAdid();
  } catch (error) {
    console.log('ScateSDK Error', error);
  }

  return true;
};

const getAdid = async () => {
  Adjust.getAdid((adid) => {
    consolelog('adid', adid);
    if (adid) {
      Purchases.setAdjustID(adid);
      ScateSDK.Init(Env.SCATE_KEY);
      ScateSDK.SetAdid(adid);
    } else {
      setTimeout(() => {
        getAdid();
      }, 3000);
    }
  });
};

export const screenTrack = async (screenName: string) => {
  await ScateSDK.Event(screenName + '_view');
  await analytics().logScreenView({
    screen_name: screenName,
  });
};

export const eventTrack = async (event: string, data: any) => {
  await ScateSDK.Event(event);
  await analytics().logEvent(event, data);
};
