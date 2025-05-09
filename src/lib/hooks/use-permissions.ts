import ReactNativeIdfaAaid, {
  type AdvertisingInfoResponse,
} from '@sparkfabrik/react-native-idfa-aaid';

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
