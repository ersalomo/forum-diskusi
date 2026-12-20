import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import RegisterInput from '../components/RegisterInput';
import { asyncRegisterUser } from '../states/users/action';

function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onRegister = async (user) => {
    if (await dispatch(asyncRegisterUser(user))) navigate('/login');
  };

  return (
    <section className="page page--narrow">
      <h1>Daftar akun</h1>
      <RegisterInput onRegister={onRegister} />
      <p>
        Sudah punya akun?
        {' '}
        <Link to="/login">Masuk di sini</Link>
      </p>
    </section>
  );
}

export default RegisterPage;
