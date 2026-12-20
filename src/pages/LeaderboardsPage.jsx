import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import LeaderboardItem from '../components/LeaderboardItem';
import { asyncReceiveLeaderboards } from '../states/leaderboards/action';

function LeaderboardsPage() {
  const leaderboards = useSelector((states) => states.leaderboards);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncReceiveLeaderboards());
  }, [dispatch]);

  return (
    <section className="page page--narrow">
      <h1>Klasemen pengguna aktif</h1>
      <div className="leaderboard-head">
        <span>Pengguna</span>
        <span>Skor</span>
      </div>
      <ol className="leaderboard">
        {leaderboards.map(({ user, score }, index) => (
          <LeaderboardItem key={user.id} rank={index + 1} user={user} score={score} />
        ))}
      </ol>
    </section>
  );
}

export default LeaderboardsPage;
