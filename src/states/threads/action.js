import { showLoading, hideLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';
import { getVoteType } from '../../utils';

const ActionType = {
  RECEIVE_THREADS: 'RECEIVE_THREADS',
  ADD_THREAD: 'ADD_THREAD',
  VOTE_THREAD: 'VOTE_THREAD',
};

function receiveThreadsActionCreator(threads) {
  return { type: ActionType.RECEIVE_THREADS, payload: { threads } };
}

function addThreadActionCreator(thread) {
  return { type: ActionType.ADD_THREAD, payload: { thread } };
}

function voteThreadActionCreator({ threadId, userId, voteType }) {
  return { type: ActionType.VOTE_THREAD, payload: { threadId, userId, voteType } };
}

function asyncAddThread({ title, body, category }) {
  return async (dispatch) => {
    dispatch(showLoading());
    let success = false;
    try {
      const thread = await api.createThread({ title, body, category });
      dispatch(addThreadActionCreator(thread));
      success = true;
    } catch (error) {
      alert(error.message);
    }
    dispatch(hideLoading());
    return success;
  };
}

// Optimistic: update state first, roll back if the API call fails.
function asyncVoteThread(threadId, voteType) {
  return async (dispatch, getState) => {
    const { authUser, threads } = getState();
    const thread = threads.find((t) => t.id === threadId);
    const previousVote = getVoteType(thread, authUser.id);

    dispatch(voteThreadActionCreator({ threadId, userId: authUser.id, voteType }));
    try {
      await api.voteThread(threadId, voteType);
    } catch (error) {
      alert(error.message);
      dispatch(voteThreadActionCreator({ threadId, userId: authUser.id, voteType: previousVote }));
    }
  };
}

export {
  ActionType,
  receiveThreadsActionCreator,
  addThreadActionCreator,
  voteThreadActionCreator,
  asyncAddThread,
  asyncVoteThread,
};
