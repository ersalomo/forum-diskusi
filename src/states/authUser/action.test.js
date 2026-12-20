/**
 * Skenario pengujian asyncSetAuthUser
 *
 * - harus menyimpan token dan men-dispatch data pengguna ketika login berhasil
 * - harus menampilkan alert dan tidak menyimpan token ketika login gagal
 */
import {
  beforeEach, describe, expect, it, vi,
} from 'vitest';
import { hideLoading, showLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';
import { asyncSetAuthUser, setAuthUserActionCreator } from './action';

const credentials = { email: 'budi@example.com', password: 'rahasia' };

describe('asyncSetAuthUser', () => {
  beforeEach(() => {
    vi.stubGlobal('alert', vi.fn());
    vi.spyOn(api, 'putAccessToken').mockImplementation(() => {});
  });

  it('should store the token and dispatch the user when login succeeds', async () => {
    const authUser = { id: 'user-1', name: 'Budi' };
    vi.spyOn(api, 'login').mockResolvedValue('token-1');
    vi.spyOn(api, 'getOwnProfile').mockResolvedValue(authUser);
    const dispatch = vi.fn();

    await asyncSetAuthUser(credentials)(dispatch);

    expect(api.login).toHaveBeenCalledWith(credentials);
    expect(api.putAccessToken).toHaveBeenCalledWith('token-1');
    expect(dispatch.mock.calls).toEqual([
      [showLoading()], [setAuthUserActionCreator(authUser)], [hideLoading()],
    ]);
  });

  it('should alert and store no token when login fails', async () => {
    vi.spyOn(api, 'login').mockRejectedValue(new Error('email or password is wrong'));
    const dispatch = vi.fn();

    await asyncSetAuthUser(credentials)(dispatch);

    expect(alert).toHaveBeenCalledWith('email or password is wrong');
    expect(api.putAccessToken).not.toHaveBeenCalled();
    expect(dispatch.mock.calls).toEqual([[showLoading()], [hideLoading()]]);
  });
});
