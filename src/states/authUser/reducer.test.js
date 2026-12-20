/**
 * Skenario pengujian authUserReducer
 *
 * - harus mengembalikan null sebagai state awal ketika action tidak dikenal
 * - harus mengembalikan data pengguna dari action SET_AUTH_USER
 * - harus mengembalikan null ketika action UNSET_AUTH_USER
 */
import { describe, expect, it } from 'vitest';
import authUserReducer from './reducer';
import { setAuthUserActionCreator, unsetAuthUserActionCreator } from './action';

const authUser = { id: 'user-1', name: 'Budi' };

describe('authUserReducer', () => {
  it('should return null as the initial state when given an unknown action', () => {
    expect(authUserReducer(undefined, { type: 'UNKNOWN' })).toBeNull();
  });

  it('should return the user when given SET_AUTH_USER', () => {
    expect(authUserReducer(null, setAuthUserActionCreator(authUser))).toEqual(authUser);
  });

  it('should return null when given UNSET_AUTH_USER', () => {
    expect(authUserReducer(authUser, unsetAuthUserActionCreator())).toBeNull();
  });
});
