/* eslint-disable react-hooks/rules-of-hooks */
import messaging from '@react-native-firebase/messaging';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { Platform } from 'react-native';

import { consolelog } from './use-log';
import { requestNotificationPermission } from './use-permissions';
import { initUser, updateUser } from './use-user';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
  handleSuccess: (notificationId) =>
    console.log(`Notification ${notificationId} successfully handled.`),
  handleError: (notificationId, error) =>
    console.log(
      `Notification ${notificationId} failed to handle, error: ${error}.`
    ),
});

export async function registerForPushNotificationsAsync() {
  const per = await requestNotificationPermission();
  consolelog('per', per);
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }
  return per;
}

export async function getDeviceToken() {
  try {
    await messaging().registerDeviceForRemoteMessages();
    const tokenDevice = await messaging().getToken();

    return tokenDevice;
  } catch (error) {
    // showErrorMessage(error?.message);
    consolelog('error', error);
  }
}

export async function schedulePushNotification(remoteMessage: object) {
  consolelog('remoteMessage', remoteMessage);
  const notifi = await Notifications.scheduleNotificationAsync({
    content: {
      title: remoteMessage.notification.title,
      body: remoteMessage.notification.body,
      data: remoteMessage.data,
    },
    trigger: { seconds: 2 },
  });
  await initUser();
  return notifi;
}

export const isPermissionGranted = async () => {
  const { status } = await Notifications.getPermissionsAsync();
  return status === 'granted';
};

export function setupNotificationHandlers() {
  consolelog('setupNotificationHandlers');
  // Bildirim tıklanma olayını dinle
  const responseListener =
    Notifications.addNotificationResponseReceivedListener(async (response) => {
      //bildirim tıklandığında

      let data: any = null;

      try {
        if (response.notification.request.trigger !== null) {
          data = response.notification.request.trigger?.payload ?? null;
        } else {
          data = response.notification.request.content?.data ?? null;
        }
      } catch (error) {
        consolelog('error', error);
      }

      if (data?.page === 'proccess') {
        await initUser();
        router.push('/profile');
        router.push({
          pathname: '/result',
          params: {
            id: data?.id,
          },
        });
      } else if (data?.page === 'profile') {
        await initUser();
        router.push('/style');
        router.push({
          pathname: '/settings',
          params: {
            id: data?.id,
          },
        });
      }
    });

  return () => {
    responseListener.remove();
  };
}

export const initNotification = async () => {
  try {
    const token = await getDeviceToken();

    await updateUser({ notification_token: token });

    // await Notifications.dismissAllNotificationsAsync();
    setupNotificationHandlers();
  } catch (error) {}

  return;
};
