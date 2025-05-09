import { getUniqueId } from 'react-native-device-info';

import { setState } from '../state';

export const initDevice = async () => {
  try {
    const deviceId = await getUniqueId();

    setState({ deviceId: deviceId.toLowerCase() });
    return true;
  } catch (error) {
    return false;
  }
};
