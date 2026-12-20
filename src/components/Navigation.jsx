import PropTypes from 'prop-types';
import { Link, NavLink } from 'react-router-dom';
import UserBadge from './UserBadge';

function Navigation({ authUser = null, onLogout }) {
  return (
    <header className="navigation">
      <div className="navigation__inner">
        <Link to="/" className="navigation__brand">Ruang Diskusi</Link>
        <nav className="navigation__links">
          <NavLink to="/" end>Threads</NavLink>
          <NavLink to="/leaderboards">Leaderboards</NavLink>
        </nav>
        <div className="navigation__user">
          {authUser ? (
            <>
              <UserBadge name={authUser.name} avatar={authUser.avatar} size={28} />
              <button type="button" className="button button--ghost" onClick={onLogout}>Keluar</button>
            </>
          ) : (
            <Link to="/login" className="button button--primary">Masuk</Link>
          )}
        </div>
      </div>
    </header>
  );
}

const userShape = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
};

Navigation.propTypes = {
  authUser: PropTypes.shape(userShape),
  onLogout: PropTypes.func.isRequired,
};

export default Navigation;
