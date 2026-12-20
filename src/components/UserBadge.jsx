import PropTypes from 'prop-types';

function UserBadge({ name, avatar = '', size = 24 }) {
  return (
    <span className="user-badge">
      {avatar && <img src={avatar} alt="" width={size} height={size} />}
      <span className="user-badge__name">{name}</span>
    </span>
  );
}

UserBadge.propTypes = {
  name: PropTypes.string.isRequired,
  avatar: PropTypes.string,
  size: PropTypes.number,
};

export default UserBadge;
