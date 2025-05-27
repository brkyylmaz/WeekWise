import { useEffect, useState } from 'react';
import { Alert, Platform } from 'react-native';
import { Adjust, AdjustConfig } from 'react-native-adjust';
import Purchases, { STOREKIT_VERSION } from 'react-native-purchases';
import ScateSDK, { ScateEvents } from 'scatesdk-react';

import { getItem, setItem } from '../storage';
import event_bus from './use-scate-event';

// const scateConfig = {
//   appToken: Env.ADJUST_KEY,
//   scateUid: Env.SCATE_KEY,
//   onboardingKey: 'IS_FIRST_TIME',
// };

// const revcatConfig = {
//   ios: Env.REPLICATE_IOS_KEY,
//   android: Env.REPLICATE_ANDROID_KEY,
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

const assets = {
  pwimg:
    'https://uedukpxdxisynwigaywx.supabase.co/storage/v1/object/public/wallory-946488/collections/2.jpg',
  ob1: 'https://uedukpxdxisynwigaywx.supabase.co/storage/v1/object/public/wallory-946488/collections/2.jpg',
  ob2: 'https://uedukpxdxisynwigaywx.supabase.co/storage/v1/object/public/wallory-946488/collections/2.jpg',
  ob3: 'https://uedukpxdxisynwigaywx.supabase.co/storage/v1/object/public/wallory-946488/collections/2.jpg',
};

const onboardingData = [
  {
    type: 'basic',
    media: assets.ob1,
    heading: '‎',
    buttonTitle: 'Continue',
    paidProducts: [],
    title: '‎',
    backgroundColor: '#ffffff',
    actionButtonColor1: '#050409',
    actionButtonColor2: '#050409',
    titleColor: '#000000',
    headingColor: '#000000',
    buttonTitleColor: '#ffffff',
  },
  {
    type: 'basic',
    media: assets.ob2,
    heading: '‎',
    buttonTitle: 'Continue',
    paidProducts: [],
    title: '‎',
    backgroundColor: '#ffffff',
    actionButtonColor1: '#050409',
    actionButtonColor2: '#050409',
    titleColor: '#000000',
    headingColor: '#000000',
    buttonTitleColor: '#ffffff',
  },
  {
    type: 'basic',
    media: assets.ob3,
    heading: '‎',
    buttonTitle: 'Continue',
    paidProducts: [],
    title: '‎',
    backgroundColor: '#ffffff',
    actionButtonColor1: '#050409',
    actionButtonColor2: '#050409',
    titleColor: '#000000',
    headingColor: '#000000',
    buttonTitleColor: '#ffffff',
  },
];

const paywallData = {
  type: 'paywall',
  media: assets.pwimg,
  title: 'Get Wallory Pro',
  heading:
    'Make it special, make it yours. \nComplete aesthetic packs: Widgets,\nwallpapers, icon packs, themes and more!',
  buttonTitle: 'Continue',
  titleColor: '#000000',
  headingColor: '#000000',
  buttonTitleColor: '#ffffff',
  backgroundColor: '#ffffff',
  actionButtonColor1: '#050409',
  actionButtonColor2: '#050409',
  paidProducts: [
    {
      identifier: 'wallory_year',
      title: 'Annual',
      price: '$69.99',

      badgeText: '50% OFF',
      badgeUnselectedColor: '#FF2727',
      badgeTextColor: '#ffffff',
      badgeSelectedColor: '#FF2727',

      selectedBackgroundColor: '#2D2451',
      unselectedBackgroundColor: '#050409',
      unselectedBorderColor: '#050409',
      selectedBorderColor: '#AAA0D5',

      descriptionText: '$5.83/mo',
      descriptionTextColor: '#AAA0D5',

      titleColor: '#ffffff',
      priceColor: '#ffffff',
    },
    {
      identifier: 'wallory_week',
      title: 'Weekly',
      price: '$2.99',

      selectedBackgroundColor: '#2D2451',
      unselectedBackgroundColor: '#050409',
      unselectedBorderColor: '#050409',
      selectedBorderColor: '#AAA0D5',

      /*
      tagText: 'Tag2',
      tagTextColor: '#ffffff',
      tagUnselectedColor: '#587BF6',
      tagSelectedColor: '#058ed2',*/

      descriptionText: '11.96/mo',
      descriptionTextColor: '#AAA0D5',

      titleColor: '#ffffff',
      priceColor: '#ffffff',
    },
  ],
  selectedPaidProduct: 'wallory_year',
  termsOfUse:
    'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
  privacyPolicy: 'https://nanbisstudio.com/privacy-policy/?app=Wallory',

  footNote: 'Auto Renewable, Cancel Anytime',

  termsOfUseColor: '#000000',
  footNoteColor: '#000000',
  restoreButtonColor: '#000000',
  privacyPolicyColor: '#000000',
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

const InitializeRevCat = async () => {
  if (state.isInit) {
    console.log(' [REVCAT] RevenueCat already initialized, skipping');
    return;
  }

  try {
    state.isInit = true;

    Purchases.addCustomerInfoUpdateListener(handle_customer_info);
    Purchases.setLogLevel(Purchases.LOG_LEVEL.DEBUG);
    const apiKey = revcatConfig[Platform.OS];
    if (!apiKey) {
      console.error(
        ` [REVCAT] No RevenueCat API key configured for platform: ${Platform.OS}`
      );
      return;
    }

    Purchases.configure({
      apiKey,
      storeKitVersion: STOREKIT_VERSION.STOREKIT_2,
    });

    try {
      const customerInfo = await Purchases.getCustomerInfo();
      if (customerInfo) {
        handle_customer_info(customerInfo);
      }

      console.log('[REVCAT] Initialization complete');
    } catch (error) {
      console.error('[REVCAT] Error retrieving customer info:', error);
    }
  } catch (error) {
    is_init = false;
    console.error('[REVCAT] Error initializing RevenueCat:', error);

    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(' [REVCAT] Showing error alert to user:', errorMessage);
    Alert.alert('Subscription Service Error', errorMessage);
  }
};

const scateSDKInit = () => {
  scShowOnboarding();

  return;
  console.log('scate_effect: init...');
  InitializeRevCat();
  const conf = new AdjustConfig(
    scateConfig.appToken,
    AdjustConfig.EnvironmentProduction
  );
  Adjust.initSdk(conf);
  Adjust.getAdid(async (adid) => {
    console.log('adjust adid', adid);
    await ScateSDK.Init(scateConfig.scateUid);
    await ScateSDK.SetAdid(adid);
    Purchases.setAdjustID(adid);
    console.log('scate_effect: init: onboarding...');
    scShowOnboarding();
  });

  return () => {
    Adjust.componentWillUnmount();
  };
};

const scShowOnboarding = async () => {
  console.log(
    ' [REVCAT] scShowOnboardinasf;aksdjfpasojfg: showing onboarding...'
  );

  const shown = await getItem(scateConfig?.onboardingKey);
  console.log(' [REVCAT] scShowOnboarding: shown', shown);
  if (shown) {
    console.log(' [REVCAT] scShowOnboarding: already shown, skipping');
    return;
  }
  setItem(scateConfig?.onboardingKey, '1');

  console.log(' [REVCAT] scShowOnboarding: showing onboarding...');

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

const scShowPaywall = () =>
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

export { scateSDKInit, scShowOnboarding, scShowPaywall };
