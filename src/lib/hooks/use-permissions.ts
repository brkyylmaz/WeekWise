import messaging from '@react-native-firebase/messaging';
import ReactNativeIdfaAaid, {
  type AdvertisingInfoResponse,
} from '@sparkfabrik/react-native-idfa-aaid';
import { Camera } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import { Alert, Linking } from 'react-native';

import { setState } from '../state';

export const initIdfa = async () => {
  ReactNativeIdfaAaid.getAdvertisingInfo()
    .then((res: AdvertisingInfoResponse) =>
      !res.isAdTrackingLimited
        ? setState({ idfa: res.id })
        : setState({ idfa: null })
    )
    .catch((err) => {});
};

export const requestCameraPermission = async () => {
  try {
    const { status } = await Camera.requestCameraPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Camera permission not granted',
        'Please grant camera permission to use this feature',
        [
          {
            text: 'Cancel',
            style: 'destructive',
            onPress: () => {},
          },
          {
            text: 'Open Settings',
            onPress: () => {
              Linking.openSettings();
            },
          },
        ]
      );
    }
    return status === 'granted';
  } catch (error) {
    console.log('error', error);
  }
};

export async function requestNotificationPermission() {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (authStatus === messaging.AuthorizationStatus.DENIED) {
    Alert.alert(
      'Notifications permission not granted',
      'Please grant notifications permission to use this feature',
      [
        {
          text: 'Cancel',
          style: 'destructive',
          onPress: () => {},
        },
        {
          text: 'Open Settings',
          onPress: () => {
            Linking.openSettings();
          },
        },
      ]
    );
  }

  return authStatus !== 0 ? true : false;
}

export const requestLibraryPermission = async () => {
  const { status } = await MediaLibrary.requestPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert(
      'Library permission not granted',
      'Please grant library permission to use this feature',
      [
        {
          text: 'Cancel',
          style: 'destructive',
          onPress: () => {},
        },
        {
          text: 'Open Settings',
          onPress: () => {
            Linking.openSettings();
          },
        },
      ]
    );
  }
  return status === 'granted';
};
