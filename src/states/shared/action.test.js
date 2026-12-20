/**
 * Skenario pengujian asyncPopulateUsersAndThreads
 *
 * - harus men-dispatch loading, data pengguna, dan data thread ketika API berhasil
 * - harus menampilkan alert dan tidak men-dispatch data ketika API gagal
 */
import {
  beforeEach, describe, expect, it, vi,
} from 'vitest';
import { hideLoading, showLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';
import asyncPopulateUsersAndThreads from './action';
import { receiveUsersActionCreator } from '../users/action';
import { receiveThreadsActionCreator } from '../threads/action';

describe('asyncPopulateUsersAndThreads', () => {
  beforeEach(() => {
    vi.stubGlobal('alert', vi.fn());
  });

  it('should dispatch users and threads when the API calls succeed', async () => {
    const users = [{ id: 'user-1' }];
    const threads = [{ id: 'thread-1' }];
    vi.spyOn(api, 'getAllUsers').mockResolvedValue(users);
    vi.spyOn(api, 'getAllThreads').mockResolvedValue(threads);
    const dispatch = vi.fn();

    await asyncPopulateUsersAndThreads()(dispatch);

    expect(dispatch.mock.calls).toEqual([
      [showLoading()],
      [receiveUsersActionCreator(users)],
      [receiveThreadsActionCreator(threads)],
      [hideLoading()],
    ]);
  });

  it('should alert and dispatch no data when an API call fails', async () => {
    vi.spyOn(api, 'getAllUsers').mockResolvedValue([]);
    vi.spyOn(api, 'getAllThreads').mockRejectedValue(new Error('Ups'));
    const dispatch = vi.fn();

    await asyncPopulateUsersAndThreads()(dispatch);

    expect(alert).toHaveBeenCalledWith('Ups');
    expect(dispatch.mock.calls).toEqual([[showLoading()], [hideLoading()]]);
  });
});
