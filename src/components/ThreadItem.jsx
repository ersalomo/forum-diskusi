import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import UserBadge from './UserBadge';
import VoteButtons from './VoteButtons';
import { postedAt, stripHtml } from '../utils';

function ThreadItem({
  id, title, body, category, createdAt, totalComments, upVotesBy, downVotesBy,
  owner, authUserId = '', onVote,
}) {
  return (
    <article className="thread-item">
      <span className="category-tag">{`#${category}`}</span>
      <h2 className="thread-item__title">
        <Link to={`/threads/${id}`}>{title}</Link>
      </h2>
      <p className="thread-item__body">{stripHtml(body)}</p>
      <footer className="thread-item__footer">
        <VoteButtons
          upVotesBy={upVotesBy}
          downVotesBy={downVotesBy}
          authUserId={authUserId}
          onVote={(voteType) => onVote(id, voteType)}
        />
        <span>{`${totalComments} komentar`}</span>
        <span>{postedAt(createdAt)}</span>
        <span className="thread-item__owner">
          dibuat oleh
          {' '}
          <UserBadge name={owner.name} avatar={owner.avatar} size={20} />
        </span>
      </footer>
    </article>
  );
}

ThreadItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  totalComments: PropTypes.number.isRequired,
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  owner: PropTypes.shape({
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string,
  }).isRequired,
  authUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

export default ThreadItem;
