import { Share } from 'react-native';

export const useShare = async () => {
  await Share.share({
    message: 'Hello, world!',
  });
};
