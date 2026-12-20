import PropTypes from 'prop-types';
import ThreadItem from './ThreadItem';

function ThreadsList({ threads, authUserId = '', onVote }) {
  if (threads.length === 0) {
    return <p className="empty">Belum ada thread.</p>;
  }

  return (
    <div className="threads-list">
      {threads.map((thread) => (
        <ThreadItem key={thread.id} {...thread} authUserId={authUserId} onVote={onVote} />
      ))}
    </div>
  );
}

ThreadsList.propTypes = {
  threads: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.string.isRequired })).isRequired,
  authUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

export default ThreadsList;
