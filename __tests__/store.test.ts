import {NativeModules} from 'react-native';

NativeModules.WifiModule = {
  scanReseaux: jest.fn(),
  connecter: jest.fn(),
  getHistorique: jest.fn(),
  reseauActuel: jest.fn(),
  addListener: jest.fn(),
  removeListeners: jest.fn(),
};

import {store} from '../src/store';

describe('Redux store', () => {
  it('has wifi slice with correct initial state', () => {
    const state = store.getState();
    expect(state.wifi).toEqual({
      reseaux: [],
      scanning: false,
      lastScan: null,
      erreur: null,
    });
  });

  it('has history slice with correct initial state', () => {
    const state = store.getState();
    expect(state.history).toEqual({
      entries: expect.any(Array),
    });
  });

  it('exposes RootState type via getState', () => {
    const state = store.getState();
    expect(state).toHaveProperty('wifi');
    expect(state).toHaveProperty('history');
  });
});
