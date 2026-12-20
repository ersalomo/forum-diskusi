/**
 * Skenario pengujian leaderboardsReducer
 *
 * - harus mengembalikan array kosong sebagai state awal ketika action tidak dikenal
 * - harus mengembalikan data leaderboard dari action RECEIVE_LEADERBOARDS
 */
import { describe, expect, it } from 'vitest';
import leaderboardsReducer from './reducer';
import { receiveLeaderboardsActionCreator } from './action';

const leaderboards = [{ user: { id: 'user-1', name: 'Budi' }, score: 10 }];

describe('leaderboardsReducer', () => {
  it('should return an empty array as the initial state when given an unknown action', () => {
    expect(leaderboardsReducer(undefined, { type: 'UNKNOWN' })).toEqual([]);
  });

  it('should return the leaderboards when given RECEIVE_LEADERBOARDS', () => {
    const action = receiveLeaderboardsActionCreator(leaderboards);
    expect(leaderboardsReducer([], action)).toEqual(leaderboards);
  });
});
