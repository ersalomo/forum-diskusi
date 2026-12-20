import { showLoading, hideLoading } from 'react-redux-loading-bar';
import api from '../../utils/api';
import { getVoteType } from '../../utils';

const ActionType = {
  RECEIVE_THREAD_DETAIL: 'RECEIVE_THREAD_DETAIL',
  CLEAR_THREAD_DETAIL: 'CLEAR_THREAD_DETAIL',
  ADD_COMMENT: 'ADD_COMMENT',
  VOTE_THREAD_DETAIL: 'VOTE_THREAD_DETAIL',
  VOTE_COMMENT: 'VOTE_COMMENT',
};

function receiveThreadDetailActionCreator(threadDetail) {
  return { type: ActionType.RECEIVE_THREAD_DETAIL, payload: { threadDetail } };
}

function clearThreadDetailActionCreator() {
  return { type: ActionType.CLEAR_THREAD_DETAIL };
}

function addCommentActionCreator(comment) {
  return { type: ActionType.ADD_COMMENT, payload: { comment } };
}

function voteThreadDetailActionCreator({ userId, voteType }) {
  return { type: ActionType.VOTE_THREAD_DETAIL, payload: { userId, voteType } };
}

function voteCommentActionCreator({ commentId, userId, voteType }) {
  return { type: ActionType.VOTE_COMMENT, payload: { commentId, userId, voteType } };
}

function asyncReceiveThreadDetail(threadId) {
  return async (dispatch) => {
    dispatch(showLoading());
    dispatch(clearThreadDetailActionCreator());
    try {
      const threadDetail = await api.getThreadDetail(threadId);
      dispatch(receiveThreadDetailActionCreator(threadDetail));
    } catch (error) {
      alert(error.message);
    }
    dispatch(hideLoading());
  };
}

function asyncAddComment({ threadId, content }) {
  return async (dispatch) => {
    dispatch(showLoading());
    let success = false;
    try {
      const comment = await api.createComment({ threadId, content });
      dispatch(addCommentActionCreator(comment));
      success = true;
    } catch (error) {
      alert(error.message);
    }
    dispatch(hideLoading());
    return success;
  };
}

function asyncVoteThreadDetail(voteType) {
  return async (dispatch, getState) => {
    const { authUser, threadDetail } = getState();
    const previousVote = getVoteType(threadDetail, authUser.id);

    dispatch(voteThreadDetailActionCreator({ userId: authUser.id, voteType }));
    try {
      await api.voteThread(threadDetail.id, voteType);
    } catch (error) {
      alert(error.message);
      dispatch(voteThreadDetailActionCreator({ userId: authUser.id, voteType: previousVote }));
    }
  };
}

function asyncVoteComment(commentId, voteType) {
  return async (dispatch, getState) => {
    const { authUser, threadDetail } = getState();
    const comment = threadDetail.comments.find((c) => c.id === commentId);
    const previousVote = getVoteType(comment, authUser.id);

    dispatch(voteCommentActionCreator({ commentId, userId: authUser.id, voteType }));
    try {
      await api.voteComment(threadDetail.id, commentId, voteType);
    } catch (error) {
      alert(error.message);
      dispatch(voteCommentActionCreator({
        commentId, userId: authUser.id, voteType: previousVote,
      }));
    }
  };
}

export {
  ActionType,
  receiveThreadDetailActionCreator,
  clearThreadDetailActionCreator,
  addCommentActionCreator,
  voteThreadDetailActionCreator,
  voteCommentActionCreator,
  asyncReceiveThreadDetail,
  asyncAddComment,
  asyncVoteThreadDetail,
  asyncVoteComment,
};
