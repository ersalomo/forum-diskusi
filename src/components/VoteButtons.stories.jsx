import VoteButtons from './VoteButtons';

export default {
  title: 'Components/VoteButtons',
  component: VoteButtons,
  argTypes: { onVote: { action: 'vote' } },
  args: { upVotesBy: ['user-2'], downVotesBy: ['user-3'], authUserId: 'user-1' },
};

export const Neutral = {};
export const UpVoted = { args: { upVotesBy: ['user-1', 'user-2'] } };
export const DownVoted = { args: { downVotesBy: ['user-1', 'user-3'] } };
