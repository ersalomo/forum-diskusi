import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import LoginInput from '../components/LoginInput';
import { asyncSetAuthUser } from '../states/authUser/action';

function LoginPage() {
  const dispatch = useDispatch();

  return (
    <section className="page page--narrow">
      <h1>Masuk</h1>
      <LoginInput onLogin={(credentials) => dispatch(asyncSetAuthUser(credentials))} />
      <p>
        Belum punya akun?
        {' '}
        <Link to="/register">Daftar di sini</Link>
      </p>
    </section>
  );
}

export default LoginPage;
