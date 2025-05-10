import * as Application from 'expo-application';
import { Platform } from 'react-native';

import { getUser } from '../state';
import { eventTrack } from './use-tracking';
import { updateUser } from './use-user';

export const initExpoApplication = async () => {
  const installTime = await Application.getInstallationTimeAsync();
  const installReferer =
    Platform.OS !== 'ios' ? await Application.getInstallReferrerAsync() : 'ios';

  const user = getUser();

  if (!user) {
    return;
  }

  if (user?.installTime === null || user?.installReferer === installTime) {
    await eventTrack('first_open', {
      installReferer: installReferer,
      installTime: installTime,
    });
    await updateUser({
      installReferer: installReferer,
      installTime: installTime,
    });
  }
  return;
};
