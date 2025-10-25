/**
 * ClipForge IAP Store
 * Manages in-app purchases
 */

import {create} from 'zustand';
import {IAPState, IAPPack} from '@types/store';

const AVAILABLE_PACKS: IAPPack[] = [
  {
    id: 'pro_transitions',
    name: 'Pro Transitions Pack',
    description: 'Unlock 20+ professional transitions',
    price: '$4.99',
    type: 'transitions',
    items: ['wipe', 'slide', 'zoom', 'push', 'rotate', 'cube', 'flip'],
  },
  {
    id: 'cinematic_luts',
    name: 'Cinematic LUTs Pack',
    description: '15 Hollywood-grade color grades',
    price: '$6.99',
    type: 'luts',
    items: ['cinema_1', 'cinema_2', 'cinema_3', 'vintage_1', 'vintage_2'],
  },
  {
    id: 'title_templates',
    name: 'Title Templates Pack',
    description: '30+ animated title templates',
    price: '$3.99',
    type: 'templates',
    items: ['lower_third_1', 'lower_third_2', 'title_1', 'title_2'],
  },
];

export const useIAPStore = create<IAPState>((set, get) => ({
  isPro: false,
  purchasedPacks: [],
  availablePacks: AVAILABLE_PACKS,

  checkProStatus: async () => {
    // TODO: Check with react-native-iap
    return false;
  },

  purchasePro: async () => {
    // TODO: Purchase pro with react-native-iap
    set({isPro: true});
    return true;
  },

  purchasePack: async (packId: string) => {
    // TODO: Purchase pack with react-native-iap
    set(state => ({
      purchasedPacks: [...state.purchasedPacks, packId],
    }));
    return true;
  },

  restorePurchases: async () => {
    // TODO: Restore purchases with react-native-iap
  },
}));
