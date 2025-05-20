import { initExpoApplication } from './use-app';
import { initDevice } from './use-device';
import { initNotification } from './use-notification';
import { initIdfa } from './use-permissions';
import { initRevenueCat } from './use-revenuecat';
import { initTracking } from './use-tracking';
import { initUpdates } from './use-updates';
import { initUser } from './use-user';

export const initAll = async () => {
  try {
    await initRevenueCat();
  } catch (error) {
    console.log('RevenueCat error', error);
  }

  try {
    await initTracking();
  } catch (error) {
    console.log('Tracking error', error);
  }

  try {
    await initIdfa();
  } catch (error) {
    console.log('Idfa error', error);
  }

  try {
    await initUpdates();
  } catch (error) {
    console.log('Update error', error);
  }

  try {
    await initDevice();
  } catch (error) {
    console.log('Device error', error);
  }

  try {
    await initUser();
  } catch (error) {
    console.log('User error', error);
  }

  try {
    await initNotification();
  } catch (error) {
    console.log('Notification error', error);
  }

  try {
    await initExpoApplication();
  } catch (error) {
    console.log('Expo application error', error);
  }
};
