/* eslint-disable react-hooks/rules-of-hooks */
import messaging from '@react-native-firebase/messaging';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { setState } from '../state';
import { updateUser } from './use-user';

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
  const per = await requestUserPermission();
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
  const tokenDevice = await messaging().getToken();

  return tokenDevice;
}

export async function schedulePushNotification(remoteMessage: object) {
  const notifi = await Notifications.scheduleNotificationAsync({
    content: {
      title: remoteMessage.notification.title,
      body: remoteMessage.notification.body,
    },
    trigger: { seconds: 2 },
  });
  return notifi;
}

export const isPermissionGranted = async () => {
  const { status } = await Notifications.getPermissionsAsync();
  return status === 'granted';
};

export async function requestUserPermission() {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  // if (authStatus == 0) {
  //   showErrorMessage(
  //     'Your notifications are turned off, if you want to receive notifications for your story, please turn on your notifications.'
  //   );
  // }
  return authStatus !== 0 ? true : false;
}

export function setupNotificationHandlers() {
  // Bildirim tıklanma olayını dinle
  Notifications.addNotificationResponseReceivedListener((response) => {
    //bildirim tıklandığında
  });

  // Uygulama açıkken bildirim geldiğinde
  Notifications.addNotificationReceivedListener((notification) => {
    // consolelog('Bildirim alındı:', notification);
  });
}

export const initNotification = async () => {
  try {
    const token = await getDeviceToken();

    await updateUser({ notification_token: token });
    setState({ notificationToken: token });

    await Notifications.dismissAllNotificationsAsync();
    setupNotificationHandlers();
  } catch (error) {}

  return;
};
