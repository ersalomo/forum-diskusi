/**
 * Skenario pengujian asyncPreloadProcess
 *
 * - harus men-dispatch data pengguna ketika token tersimpan masih berlaku
 * - harus men-dispatch pengguna null ketika token tidak berlaku
 * - harus langsung menyelesaikan preload ketika tidak ada token
 */
import {
  describe, expect, it, vi,
} from 'vitest';
import { hideLoading, showLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';
import { asyncPreloadProcess, setIsPreloadActionCreator } from './action';
import { setAuthUserActionCreator } from '../authUser/action';

describe('asyncPreloadProcess', () => {
  it('should dispatch the user when the stored token is valid', async () => {
    const authUser = { id: 'user-1' };
    vi.spyOn(api, 'getAccessToken').mockReturnValue('token-1');
    vi.spyOn(api, 'getOwnProfile').mockResolvedValue(authUser);
    const dispatch = vi.fn();

    await asyncPreloadProcess()(dispatch);

    expect(dispatch.mock.calls).toEqual([
      [showLoading()], [setAuthUserActionCreator(authUser)],
      [setIsPreloadActionCreator(false)], [hideLoading()],
    ]);
  });

  it('should dispatch a null user when the stored token is invalid', async () => {
    vi.spyOn(api, 'getAccessToken').mockReturnValue('expired');
    vi.spyOn(api, 'getOwnProfile').mockRejectedValue(new Error('invalid token'));
    const dispatch = vi.fn();

    await asyncPreloadProcess()(dispatch);

    expect(dispatch.mock.calls).toEqual([
      [showLoading()], [setAuthUserActionCreator(null)],
      [setIsPreloadActionCreator(false)], [hideLoading()],
    ]);
  });

  it('should finish preloading without a profile request when there is no token', async () => {
    vi.spyOn(api, 'getAccessToken').mockReturnValue('');
    vi.spyOn(api, 'getOwnProfile');
    const dispatch = vi.fn();

    await asyncPreloadProcess()(dispatch);

    expect(api.getOwnProfile).not.toHaveBeenCalled();
    expect(dispatch.mock.calls).toEqual([
      [showLoading()], [setIsPreloadActionCreator(false)], [hideLoading()],
    ]);
  });
});
