/**
 * Skenario pengujian utilitas vote
 *
 * - applyVote harus memindahkan, menghapus, dan menambahkan vote pengguna
 * - getVoteType harus mengembalikan 1, -1, atau 0 sesuai vote pengguna
 */
import { describe, expect, it } from 'vitest';
import { applyVote, getVoteType } from '.';

const votes = { upVotesBy: ['a'], downVotesBy: ['b'] };

describe('vote utils', () => {
  it('should move, remove, and add the user vote', () => {
    expect(applyVote(votes, 'a', -1)).toEqual({ upVotesBy: [], downVotesBy: ['b', 'a'] });
    expect(applyVote(votes, 'b', 0)).toEqual({ upVotesBy: ['a'], downVotesBy: [] });
    expect(applyVote(votes, 'c', 1)).toEqual({ upVotesBy: ['a', 'c'], downVotesBy: ['b'] });
  });

  it('should return the vote type of the user', () => {
    expect(getVoteType(votes, 'a')).toBe(1);
    expect(getVoteType(votes, 'b')).toBe(-1);
    expect(getVoteType(votes, 'c')).toBe(0);
  });
});
