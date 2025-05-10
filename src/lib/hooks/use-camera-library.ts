/* eslint-disable max-lines-per-function */
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';

import { requestCameraPermission } from './use-permissions';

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
