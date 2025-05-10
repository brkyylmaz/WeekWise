/* eslint-disable react-hooks/rules-of-hooks */
import { Env } from '@env';
import { Adjust, AdjustConfig } from 'react-native-adjust';
import { ScateSDK } from 'scatesdk-react';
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
    Adjust.getAdid((adid) => {
      ScateSDK.Init(Env.SCATE_KEY);
      ScateSDK.SetAdid(adid);
    });
  } catch (error) {
    console.log('ScateSDK Error', error);
  }

  return true;
};
