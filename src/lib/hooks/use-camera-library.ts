/* eslint-disable max-lines-per-function */
import { Camera, CameraView } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { useEffect, useRef, useState } from 'react';

export default function useCameraLibrary() {
  const [image, setImage] = useState<string | null>(null);
  const [facing, setFacing] = useState<'back' | 'front'>('back');
  const [cameraPermission, setCameraPermission] = useState<boolean | null>(
    null
  );
  const [galleryLastImage, setGalleryLastImage] = useState<string | null>(null);
  const cameraRef = useRef<Camera>(null);
  const cameraViewRef = useRef<CameraView>(null);
  useEffect(() => {
    requestCameraPermission();
    getLastImageOnGallery();
  }, []);

  const requestCameraPermission = async () => {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setCameraPermission(status === 'granted');
      return status === 'granted';
    } catch (error) {
      console.log('error', error);
    }
    getLastImageOnGallery();
  };

  const takePhoto = async () => {
    try {
      const photo = await cameraViewRef.current?.takePictureAsync({
        quality: 1,
        base64: true,
      });
      return photo;
      setImage(photo || '');
    } catch (error) {
      console.log('error', error);
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 1,
        base64: true,
      });
      if (!result.canceled) {
        setImage(result.assets[0]);
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  const getLastImageOnGallery = async () => {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();

      if (status === 'granted') {
        const { assets } = await MediaLibrary.getAssetsAsync({
          first: 1,
          mediaType: 'photo',
          sortBy: [MediaLibrary.SortBy.default],
        });

        if (assets.length > 0) {
          setGalleryLastImage(assets[0].uri);
        }
      }
    } catch (error) {
      console.log('error getting last image:', error);
    }
  };

  return {
    setFacing,
    cameraPermission,
    image,
    pickImage,
    takePhoto,
    facing,
    cameraViewRef,
    cameraRef,
    requestCameraPermission,
    Camera,
    CameraView,
    galleryLastImage,
    setImage,
  };
}
