/**
 * Skenario pengujian thunk threads
 *
 * asyncAddThread
 * - harus men-dispatch thread baru dan mengembalikan true ketika API berhasil
 * - harus menampilkan alert dan mengembalikan false ketika API gagal
 *
 * asyncVoteThread
 * - harus men-dispatch vote sebelum API dipanggil (optimistic update)
 * - harus mengembalikan vote semula dan menampilkan alert ketika API gagal
 */
import {
  beforeEach, describe, expect, it, vi,
} from 'vitest';
import { hideLoading, showLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';
import {
  addThreadActionCreator, asyncAddThread, asyncVoteThread, voteThreadActionCreator,
} from './action';

beforeEach(() => {
  vi.stubGlobal('alert', vi.fn());
});

describe('asyncAddThread', () => {
  const input = { title: 'Judul', body: 'Isi', category: 'redux' };

  it('should dispatch the new thread and return true when the API call succeeds', async () => {
    const thread = { id: 'thread-1', ...input };
    vi.spyOn(api, 'createThread').mockResolvedValue(thread);
    const dispatch = vi.fn();

    expect(await asyncAddThread(input)(dispatch)).toBe(true);
    expect(dispatch.mock.calls).toEqual([
      [showLoading()], [addThreadActionCreator(thread)], [hideLoading()],
    ]);
  });

  it('should alert and return false when the API call fails', async () => {
    vi.spyOn(api, 'createThread').mockRejectedValue(new Error('Ups'));
    const dispatch = vi.fn();

    expect(await asyncAddThread(input)(dispatch)).toBe(false);
    expect(alert).toHaveBeenCalledWith('Ups');
    expect(dispatch.mock.calls).toEqual([[showLoading()], [hideLoading()]]);
  });
});

describe('asyncVoteThread', () => {
  const getState = () => ({
    authUser: { id: 'user-1' },
    threads: [{ id: 'thread-1', upVotesBy: ['user-1'], downVotesBy: [] }],
  });
  const vote = (voteType) => voteThreadActionCreator({ threadId: 'thread-1', userId: 'user-1', voteType });

  it('should dispatch the vote before calling the API', async () => {
    const dispatch = vi.fn();
    vi.spyOn(api, 'voteThread').mockImplementation(async () => {
      expect(dispatch).toHaveBeenCalledWith(vote(-1));
    });

    await asyncVoteThread('thread-1', -1)(dispatch, getState);

    expect(api.voteThread).toHaveBeenCalledWith('thread-1', -1);
    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(alert).not.toHaveBeenCalled();
  });

  it('should restore the previous vote and alert when the API call fails', async () => {
    vi.spyOn(api, 'voteThread').mockRejectedValue(new Error('Ups'));
    const dispatch = vi.fn();

    await asyncVoteThread('thread-1', -1)(dispatch, getState);

    expect(dispatch.mock.calls).toEqual([[vote(-1)], [vote(1)]]);
    expect(alert).toHaveBeenCalledWith('Ups');
  });
});
