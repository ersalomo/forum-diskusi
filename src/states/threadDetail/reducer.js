import { ActionType } from './action';
import { applyVote } from '../../utils';

function threadDetailReducer(threadDetail = null, action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_THREAD_DETAIL:
      return action.payload.threadDetail;
    case ActionType.CLEAR_THREAD_DETAIL:
      return null;
    case ActionType.ADD_COMMENT:
      return { ...threadDetail, comments: [action.payload.comment, ...threadDetail.comments] };
    case ActionType.VOTE_THREAD_DETAIL: {
      const { userId, voteType } = action.payload;
      return { ...threadDetail, ...applyVote(threadDetail, userId, voteType) };
    }
    case ActionType.VOTE_COMMENT: {
      const { commentId, userId, voteType } = action.payload;
      return {
        ...threadDetail,
        comments: threadDetail.comments.map((comment) => (comment.id === commentId
          ? { ...comment, ...applyVote(comment, userId, voteType) }
          : comment)),
      };
    }
    default:
      return threadDetail;
  }
}

export default threadDetailReducer;
