/* eslint-disable max-lines-per-function */
import { Env } from '@env';
import { Platform } from 'react-native';
import Purchases from 'react-native-purchases';

import { conf } from '../../../nanbis.config';
import { getDeviceId, setState } from '../state';
import { supabase } from './use-supabase';
import { updateUser } from './use-user';

const API_KEY =
  Platform.OS === 'ios'
    ? Env.REVENUECAT_API_IOS_KEY // Test API key
    : Env.REVENUECAT_API_IOS_KEY; // Production API key

if (Env.REVENUECAT_API_IOS_KEY !== 'aaa') {
  Purchases.configure({
    apiKey: API_KEY,
  });
}

export const getRevenueCatUSer = async () => await Purchases.getCustomerInfo();

export const getOfferings = async () => {
  const offerings = await Purchases.getOfferings();
  return offerings;
};

async function checkProStatus() {
  try {
    const customerInfo = await Purchases.getCustomerInfo();
    const hasPro = customerInfo?.entitlements?.active?.['pro'] !== undefined;

    return hasPro;
  } catch (error) {
    return false;
  }
}

export const initRevenueCat = async () => {
  try {
    const member = await getRevenueCatUSer();
    const isPro = await checkProStatus();

    await updateUser({
      revenuecat_id: member.originalAppUserId,
      isProMember: isPro,
    });
    setState({ isPro, revenuecatId: member.originalAppUserId });
  } catch (error) {}

  return;
};

export const initPurchases = async () => {
  const COIN_AMOUNTS = conf.products;

  const customerInfo = await getRevenueCatUSer();
  const device = getDeviceId();

  const allTransactions = [
    ...customerInfo.nonSubscriptionTransactions.map((transaction: any) => ({
      transactionIdentifier: transaction.transactionIdentifier,
      productIdentifier: transaction.productIdentifier,
      purchaseDate: transaction.purchaseDate,
    })),

    ...Object.entries(customerInfo.subscriptionsByProductIdentifier || {}).map(
      ([productId, data]: [string, any]) => ({
        transactionIdentifier: data.storeTransactionId,
        productIdentifier: productId,
        purchaseDate: data.purchaseDate,
      })
    ),
  ];

  const coinUpdate = await Promise.all(
    allTransactions.map(async (transaction) => {
      if (!transaction.transactionIdentifier) return 0;
      const purchased = await supabase
        .from('purchased')
        .select('*')
        .eq('transactionIdentifier', transaction.transactionIdentifier)
        .eq('device', device);

      if (purchased.data?.length === 0) {
        const addPurchased = await supabase.from('purchased').insert({
          device,
          transactionIdentifier: transaction.transactionIdentifier,
          coin:
            COIN_AMOUNTS[
              transaction.productIdentifier as keyof typeof COIN_AMOUNTS
            ] || 0,
        });

        if (!addPurchased.error && transaction.productIdentifier) {
          const coinAmount =
            COIN_AMOUNTS[
              transaction.productIdentifier as keyof typeof COIN_AMOUNTS
            ] || 0;
          return coinAmount;
        }
      }
      return 0;
    })
  ).then((amounts) => amounts.reduce((sum, amount) => sum + amount, 0));

  if (coinUpdate > 0 && allTransactions.length) {
    await setState({ balance: coinUpdate });
  }
};
