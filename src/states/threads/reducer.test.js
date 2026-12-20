/**
 * Skenario pengujian threadsReducer
 *
 * - harus mengembalikan state awal ketika action tidak dikenal
 * - harus mengembalikan daftar thread dari action RECEIVE_THREADS
 * - harus menaruh thread baru di urutan pertama ketika action ADD_THREAD
 * - harus menambahkan up-vote hanya pada thread yang dipilih ketika action VOTE_THREAD
 * - harus memindahkan up-vote menjadi down-vote milik pengguna yang sama
 * - harus menghapus vote pengguna ketika voteType netral
 */
import { describe, expect, it } from 'vitest';
import threadsReducer from './reducer';
import {
  addThreadActionCreator, receiveThreadsActionCreator, voteThreadActionCreator,
} from './action';

const threads = [
  { id: 'thread-1', upVotesBy: [], downVotesBy: [] },
  { id: 'thread-2', upVotesBy: ['user-1'], downVotesBy: ['user-2'] },
];

describe('threadsReducer', () => {
  it('should return the initial state when given an unknown action', () => {
    expect(threadsReducer(undefined, { type: 'UNKNOWN' })).toEqual([]);
  });

  it('should return the threads when given RECEIVE_THREADS', () => {
    expect(threadsReducer([], receiveThreadsActionCreator(threads))).toEqual(threads);
  });

  it('should prepend the new thread when given ADD_THREAD', () => {
    const thread = { id: 'thread-3', upVotesBy: [], downVotesBy: [] };
    expect(threadsReducer(threads, addThreadActionCreator(thread))).toEqual([thread, ...threads]);
  });

  it('should up-vote only the selected thread when given VOTE_THREAD', () => {
    const action = voteThreadActionCreator({ threadId: 'thread-1', userId: 'user-1', voteType: 1 });
    expect(threadsReducer(threads, action)).toEqual([
      { id: 'thread-1', upVotesBy: ['user-1'], downVotesBy: [] },
      threads[1],
    ]);
  });

  it('should move an up-vote to a down-vote for the same user', () => {
    const action = voteThreadActionCreator({ threadId: 'thread-2', userId: 'user-1', voteType: -1 });
    expect(threadsReducer(threads, action)[1]).toEqual({
      id: 'thread-2', upVotesBy: [], downVotesBy: ['user-2', 'user-1'],
    });
  });

  it('should remove the user vote when the vote is neutral', () => {
    const action = voteThreadActionCreator({ threadId: 'thread-2', userId: 'user-2', voteType: 0 });
    expect(threadsReducer(threads, action)[1]).toEqual({
      id: 'thread-2', upVotesBy: ['user-1'], downVotesBy: [],
    });
  });
});
