/* eslint-disable max-lines-per-function */
import { Camera } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { Alert, Linking } from 'react-native';

const requestCameraPermission = async () => {
  try {
    const { status } = await Camera.requestCameraPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Camera permission not granted',
        'Please grant camera permission to use this feature',
        [
          {
            text: 'Cancel',
            onPress: () => {
              console.log('Cancel Pressed');
            },
          },
          {
            text: 'Open Settings',
            onPress: () => {
              console.log('Open Settings Pressed');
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

export const takePhoto = async () => {
  await requestCameraPermission();
  try {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      base64: true,
      allowsEditing: true,
    });

    if (!result.canceled) {
      return result.assets[0];
    }
  } catch (error) {
    console.error('Camera Error:', error);
  }
};

export const pickImage = async (count?: number) => {
  await requestCameraPermission();
  try {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
      base64: true,
      selectionLimit: count || 1,
    });
    if (!result.canceled) {
      return result.assets[0];
    }
  } catch (error) {
    console.log('error', error);
  }
};

export const getLastImageOnGallery = async (count?: number) => {
  await requestCameraPermission();
  try {
    const { status } = await MediaLibrary.requestPermissionsAsync();

    if (status === 'granted') {
      const { assets } = await MediaLibrary.getAssetsAsync({
        first: count || 1,
        mediaType: 'photo',
        sortBy: [MediaLibrary.SortBy.default],
      });

      if (assets.length > 0) {
        return assets;
      }
    }
  } catch (error) {
    console.log('error getting last image:', error);
  }
};
