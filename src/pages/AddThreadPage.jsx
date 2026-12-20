import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ThreadInput from '../components/ThreadInput';
import { asyncAddThread } from '../states/threads/action';

function AddThreadPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onAddThread = async (thread) => {
    if (await dispatch(asyncAddThread(thread))) navigate('/');
  };

  return (
    <section className="page page--narrow">
      <h1>Buat thread baru</h1>
      <ThreadInput onSubmit={onAddThread} />
    </section>
  );
}

export default AddThreadPage;
