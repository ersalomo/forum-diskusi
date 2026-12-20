import PropTypes from 'prop-types';
import CommentItem from './CommentItem';

function CommentsList({ comments, authUserId = '', onVote }) {
  return (
    <section className="comments-list">
      <h2>{`Komentar (${comments.length})`}</h2>
      {comments.length === 0 && <p className="empty">Belum ada komentar.</p>}
      {comments.map((comment) => (
        <CommentItem key={comment.id} {...comment} authUserId={authUserId} onVote={onVote} />
      ))}
    </section>
  );
}

CommentsList.propTypes = {
  comments: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.string.isRequired })).isRequired,
  authUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

export default CommentsList;
