import * as Application from 'expo-application';

import { getUser } from '../state';
import { updateUser } from './use-user';

export const initExpoApplication = async () => {
  return;
  const installTime = await Application.getInstallationTimeAsync();
  const installReferer = await Application.getInstallReferrerAsync();

  const user = getUser();

  if (!user) {
    return;
  }

  if (user?.installTime === null || user?.installReferer === installTime) {
    updateUser({
      installReferer,
      installTime,
    });
  }
};
