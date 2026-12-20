import PropTypes from 'prop-types';

function ArrowIcon({ down = false }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style={down ? { transform: 'rotate(180deg)' } : undefined}>
      <path d="M12 4l7 8h-4.5v8h-5v-8H5z" fill="currentColor" />
    </svg>
  );
}

ArrowIcon.propTypes = { down: PropTypes.bool };

function VoteButtons({
  upVotesBy, downVotesBy, authUserId = '', onVote,
}) {
  const isUp = upVotesBy.includes(authUserId);
  const isDown = downVotesBy.includes(authUserId);

  const handleVote = (voteType) => {
    if (!authUserId) {
      alert('Silakan masuk terlebih dahulu untuk memberi vote.');
      return;
    }
    // Clicking an active vote again resets it to neutral.
    const isActive = (voteType === 1 && isUp) || (voteType === -1 && isDown);
    onVote(isActive ? 0 : voteType);
  };

  return (
    <div className="vote-buttons">
      <button
        type="button"
        className={`vote-button ${isUp ? 'vote-button--up' : ''}`}
        aria-pressed={isUp}
        aria-label="Up-vote"
        onClick={() => handleVote(1)}
      >
        <ArrowIcon />
        <span>{upVotesBy.length}</span>
      </button>
      <button
        type="button"
        className={`vote-button ${isDown ? 'vote-button--down' : ''}`}
        aria-pressed={isDown}
        aria-label="Down-vote"
        onClick={() => handleVote(-1)}
      >
        <ArrowIcon down />
        <span>{downVotesBy.length}</span>
      </button>
    </div>
  );
}

VoteButtons.propTypes = {
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  authUserId: PropTypes.string,
  onVote: PropTypes.func.isRequired,
};

export default VoteButtons;
