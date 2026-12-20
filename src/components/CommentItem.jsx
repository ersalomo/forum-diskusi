import PropTypes from 'prop-types';
import UserBadge from './UserBadge';
import VoteButtons from './VoteButtons';
import { postedAt, stripHtml } from '../utils';

function CommentItem({
  id, content, createdAt, owner, upVotesBy, downVotesBy, authUserId = '', onVote,
}) {
  return (
    <div className="comment-item">
      <div className="comment-item__meta">
        <UserBadge name={owner.name} avatar={owner.avatar} size={24} />
        <span>{postedAt(createdAt)}</span>
      </div>
      <p className="comment-item__content">{stripHtml(content)}</p>
      <VoteButtons
        upVotesBy={upVotesBy}
        downVotesBy={downVotesBy}
        authUserId={authUserId}
        onVote={(voteType) => onVote(id, voteType)}
      />
    </div>
  );
}

CommentItem.propTypes = {
  id: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  owner: PropTypes.shape({
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string,
  }).isRequired,
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  authUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

export default CommentItem;
