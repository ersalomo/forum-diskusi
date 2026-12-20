import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import ThreadsList from '../components/ThreadsList';
import CategoryFilter from '../components/CategoryFilter';
import asyncPopulateUsersAndThreads from '../states/shared/action';
import { asyncVoteThread } from '../states/threads/action';
import { setCategoryFilterActionCreator } from '../states/filter/action';

function HomePage() {
  const threads = useSelector((states) => states.threads);
  const users = useSelector((states) => states.users);
  const authUser = useSelector((states) => states.authUser);
  const categoryFilter = useSelector((states) => states.categoryFilter);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncPopulateUsersAndThreads());
  }, [dispatch]);

  const categories = [...new Set(threads.map((thread) => thread.category))];
  const threadList = threads
    .filter((thread) => !categoryFilter || thread.category === categoryFilter)
    .map((thread) => ({
      ...thread,
      owner: users.find((user) => user.id === thread.ownerId) || { name: 'Pengguna' },
    }));

  return (
    <section className="page">
      <div className="page__header">
        <h1>Diskusi terbaru</h1>
        {authUser && <Link to="/new" className="button button--primary">+ Thread baru</Link>}
      </div>
      <CategoryFilter
        categories={categories}
        selected={categoryFilter}
        onSelect={(category) => dispatch(setCategoryFilterActionCreator(category))}
      />
      <ThreadsList
        threads={threadList}
        authUserId={authUser?.id}
        onVote={(threadId, voteType) => dispatch(asyncVoteThread(threadId, voteType))}
      />
    </section>
  );
}

export default HomePage;
