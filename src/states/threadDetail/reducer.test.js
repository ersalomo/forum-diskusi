/**
 * Skenario pengujian threadDetailReducer
 *
 * - harus mengembalikan state awal ketika action tidak dikenal
 * - harus mengembalikan detail thread dari action RECEIVE_THREAD_DETAIL
 * - harus mengosongkan state ketika action CLEAR_THREAD_DETAIL
 * - harus menaruh komentar baru di urutan pertama ketika action ADD_COMMENT
 * - harus mengubah vote thread ketika action VOTE_THREAD_DETAIL
 * - harus mengubah vote hanya pada komentar yang dipilih ketika action VOTE_COMMENT
 */
import { describe, expect, it } from 'vitest';
import threadDetailReducer from './reducer';
import {
  addCommentActionCreator, clearThreadDetailActionCreator, receiveThreadDetailActionCreator,
  voteCommentActionCreator, voteThreadDetailActionCreator,
} from './action';

const threadDetail = {
  id: 'thread-1',
  upVotesBy: [],
  downVotesBy: [],
  comments: [
    { id: 'comment-1', upVotesBy: [], downVotesBy: [] },
    { id: 'comment-2', upVotesBy: [], downVotesBy: [] },
  ],
};

describe('threadDetailReducer', () => {
  it('should return the initial state when given an unknown action', () => {
    expect(threadDetailReducer(undefined, { type: 'UNKNOWN' })).toBeNull();
  });

  it('should return the thread detail when given RECEIVE_THREAD_DETAIL', () => {
    const action = receiveThreadDetailActionCreator(threadDetail);
    expect(threadDetailReducer(null, action)).toEqual(threadDetail);
  });

  it('should clear the state when given CLEAR_THREAD_DETAIL', () => {
    expect(threadDetailReducer(threadDetail, clearThreadDetailActionCreator())).toBeNull();
  });

  it('should prepend the new comment when given ADD_COMMENT', () => {
    const comment = { id: 'comment-3', upVotesBy: [], downVotesBy: [] };
    expect(threadDetailReducer(threadDetail, addCommentActionCreator(comment))).toEqual({
      ...threadDetail, comments: [comment, ...threadDetail.comments],
    });
  });

  it('should vote the thread when given VOTE_THREAD_DETAIL', () => {
    const action = voteThreadDetailActionCreator({ userId: 'user-1', voteType: 1 });
    expect(threadDetailReducer(threadDetail, action)).toEqual({
      ...threadDetail, upVotesBy: ['user-1'],
    });
  });

  it('should vote only the selected comment when given VOTE_COMMENT', () => {
    const action = voteCommentActionCreator({ commentId: 'comment-2', userId: 'user-1', voteType: -1 });
    expect(threadDetailReducer(threadDetail, action)).toEqual({
      ...threadDetail,
      comments: [
        threadDetail.comments[0],
        { id: 'comment-2', upVotesBy: [], downVotesBy: ['user-1'] },
      ],
    });
  });
});
