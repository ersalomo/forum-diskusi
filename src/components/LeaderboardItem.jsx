import PropTypes from 'prop-types';
import UserBadge from './UserBadge';

function LeaderboardItem({ rank, user, score }) {
  return (
    <li className="leaderboard-item">
      <span className="leaderboard-item__rank">{rank}</span>
      <UserBadge name={user.name} avatar={user.avatar} size={36} />
      <span className="leaderboard-item__score">{score}</span>
    </li>
  );
}

LeaderboardItem.propTypes = {
  rank: PropTypes.number.isRequired,
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }).isRequired,
  score: PropTypes.number.isRequired,
};

export default LeaderboardItem;
