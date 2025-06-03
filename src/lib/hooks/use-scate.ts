import { useEffect, useState } from 'react';
import Purchases from 'react-native-purchases';
import ScateSDK, { ScateEvents } from 'scatesdk-react';

import event_bus from './use-scate-event';

// const scateConfig = {
//   appToken: Env.ADJUST_KEY,
//   scateUid: Env.SCATE_KEY,
//   onboardingKey: 'IS_FIRST_TIME',
// };

// const revcatConfig = {
//   ios: Env.REVENUECAT_API_IOS_KEY,
//   android: Env.REVENUECAT_API_ANDROID_KEY,
//   defaultEntitlement: 'pro',
// };

const scateConfig = {
  appToken: 'ycuhwyqb5tz4',
  scateUid: 'gbMHJ',
  onboardingKey: 'onboardingshown53455',
};

const revcatConfig = {
  ios: 'appl_DnjzTKzJEARhXMcIwWmiUJpzhYp',
  android: '',
  defaultEntitlement: 'wallory_pass',
};

const state = {
  customerInfo: {},
  setIsActive: (isActive) => {},
  isInit: false,
};

/**
 * Custom hook to check if user has an active entitlement
 * @param entitlementId The entitlement ID to check for (defaults to 'wallory_pass')
 * @returns boolean indicating if the entitlement is active
 */
export const useHasActiveEntitlement = (
  entitlementId = revcatConfig.defaultEntitlement
) => {
  const checkEntitlement = (customerInfo) => {
    try {
      const hasEntitlement = !!customerInfo?.entitlements.active[entitlementId];
      setIsActive(hasEntitlement);
    } catch (error) {
      setIsActive(false);
    }
  };

  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    // Check immediately
    checkEntitlement(state.customerInfo);

    // Set up listener for customer info updates
    const listenerFunction = (customerInfo) => {
      checkEntitlement(customerInfo);
    };

    Purchases.addCustomerInfoUpdateListener(listenerFunction);

    // Cleanup listener on unmount
    return () => {
      Purchases.removeCustomerInfoUpdateListener(listenerFunction);
    };
  }, [entitlementId]);

  return isActive;
};

const handle_customer_info = async (customerInfo) => {
  state.customerInfo = customerInfo;
};

const scShowOnboarding = async (onboardingData: any, paywallData: any) => {
  paywallEvents(() => {});
  ScateSDK.ShowOnboarding(
    JSON.stringify([...onboardingData, paywallData])
  ).then(console.log);
};

const paywallEvents = (cb = (ok = false) => {}) => {
  const packageprms = Purchases.getOfferings();

  const cleanups = [];
  const defer = () => {
    cleanups.forEach((cleanup) => cleanup());
    ScateSDK.CloseOnboarding();
  };
  const resolve = (ok) => {
    console.log(' [REVCAT] presentPaywall: resolve', ok);
    defer();
    cb(ok);
  };
  const reject = (error) => {
    console.log(' [REVCAT] presentPaywall: reject', error);
    defer();
    cb(false);
  };

  cleanups.push(
    event_bus.once('SC_ONBOARDING_SCREEN_CLOSED', () => {
      resolve(false);
    }),
    event_bus.once('SC_ONBOARDING_SCREENS_FINISHED', async (prodId) => {
      purchaseProduct(packageprms, prodId).then(resolve).catch(reject);
    }),
    event_bus.once('SC_RESTORE_PURCHASE_CLICKED', async () => {
      const customerInfo = await Purchases.restorePurchases();
      handle_customer_info(customerInfo);
      resolve(
        !!customerInfo.entitlements.active[revcatConfig.defaultEntitlement]
      );
    })
  );

  return () => {
    cleanups.forEach((cleanup) => cleanup());
  };
};

const scShowPaywall = (paywallData: any) =>
  new Promise(async (res, rej) => {
    await Purchases.syncPurchases();
    const customerInfo = await Purchases.getCustomerInfo();
    const hasEntitlement =
      !!customerInfo?.entitlements.active[revcatConfig.defaultEntitlement];
    if (hasEntitlement) {
      console.log(
        ' [REVCAT] presentPaywall: User already has entitlement, skipping'
      );
      res(true);
      return;
    }

    paywallEvents(res);

    try {
      //await Purchases.syncPurchases();
      console.log('scShowPaywall: showing paywall...');
      ScateSDK.ShowOnboarding(JSON.stringify([paywallData])).then(console.log);
    } catch (error) {
      console.error('[REVCAT] Error showing paywall:', error);
    }
  });

const purchaseProduct = async (offeringPromise, productId) => {
  const packages = (await offeringPromise).current.availablePackages;
  const selectedPackage = packages.find(
    (x) => x.product.identifier == productId
  );
  if (!selectedPackage) {
    throw new Error('Product not found for id: ' + productId);
  }

  const { customerInfo } = await Purchases.purchasePackage(selectedPackage);
  handle_customer_info(customerInfo);
  return !!customerInfo.entitlements.active[revcatConfig.defaultEntitlement];
};

(() => {
  const func = (eventname, payload) => {
    event_bus.dispatch('SC_' + eventname, payload);
  };

  const events = [
    'ONBOARDING_SCREENS_FINISHED',
    'ONBOARDING_SCREEN_CLOSED',
    'RESTORE_PURCHASE_CLICKED',

    /*
        ScateEvents.PAID_PRODUCT_CLICKED,
        ScateEvents.PAYWALL_SCREEN_CLOSED,
        ScateEvents.PAYWALL_SCREEN_FINISHED,
        ScateEvents.REMOTE_CONFIG_READY,*/
  ];

  events.forEach((event) => {
    ScateSDK.AddListener(ScateEvents[event], (...args) => {
      func(event, args);
    });
  });
})();

export { scShowOnboarding, scShowPaywall };
