import { ActionType } from './action';
import { applyVote } from '../../utils';

function threadsReducer(threads = [], action = {}) {
  switch (action.type) {
    case ActionType.RECEIVE_THREADS:
      return action.payload.threads;
    case ActionType.ADD_THREAD:
      return [action.payload.thread, ...threads];
    case ActionType.VOTE_THREAD: {
      const { threadId, userId, voteType } = action.payload;
      return threads.map((thread) => (thread.id === threadId
        ? { ...thread, ...applyVote(thread, userId, voteType) }
        : thread));
    }
    default:
      return threads;
  }
}

export default threadsReducer;
