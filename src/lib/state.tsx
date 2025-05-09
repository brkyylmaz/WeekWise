import { create } from 'zustand';

import { createSelectors } from './utils';

interface AuthState {
  user: object | null;
  revenuecatId: string | null;
  notificationToken: string | null;
  deviceId: string | null;
  location: object | null;
  language: string | null;
  isPro: boolean;
  balance: number;
  isAppFirstOpen: boolean;
  idfa: string | null;
  setState: (state: any) => void;
}

const _useAuth = create<AuthState>((set) => ({
  user: null,
  revenuecatId: null,
  notificationToken: null,
  deviceId: null,
  location: null,
  language: null,
  isPro: false,
  balance: 0,
  isAppFirstOpen: false,
  idfa: null,
  setState: (state: Partial<AuthState>) => set(state),
}));

export const useAuth = createSelectors(_useAuth);

export const setState = (state: any) => _useAuth.getState().setState(state);
export const getUser = () => _useAuth.getState().user;
export const getDeviceId = () => _useAuth.getState().deviceId;
export const getLocation = () => _useAuth.getState().location;
export const getLanguage = () => _useAuth.getState().language;
export const getIsPro = () => _useAuth.getState().isPro;
export const getBalance = () => _useAuth.getState().balance;
export const getIsAppFirstOpen = () => _useAuth.getState().isAppFirstOpen;
export const getRevenuecatId = () => _useAuth.getState().revenuecatId;
export const getNotificationToken = () => _useAuth.getState().notificationToken;
export const getIdfa = () => _useAuth.getState().idfa;
