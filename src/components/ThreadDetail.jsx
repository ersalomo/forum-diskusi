import PropTypes from 'prop-types';
import UserBadge from './UserBadge';
import VoteButtons from './VoteButtons';
import { postedAt, stripHtml } from '../utils';

function ThreadDetail({
  title, body, category, createdAt, owner, upVotesBy, downVotesBy, authUserId = '', onVote,
}) {
  return (
    <article className="thread-detail">
      <span className="category-tag">{`#${category}`}</span>
      <h1 className="thread-detail__title">{title}</h1>
      <div className="thread-detail__meta">
        <UserBadge name={owner.name} avatar={owner.avatar} size={32} />
        <span>{postedAt(createdAt)}</span>
      </div>
      <p className="thread-detail__body">{stripHtml(body)}</p>
      <VoteButtons
        upVotesBy={upVotesBy}
        downVotesBy={downVotesBy}
        authUserId={authUserId}
        onVote={onVote}
      />
    </article>
  );
}

ThreadDetail.propTypes = {
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  owner: PropTypes.shape({
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }).isRequired,
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  authUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

export default ThreadDetail;
