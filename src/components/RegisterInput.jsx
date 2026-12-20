import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';

function RegisterInput({ onRegister }) {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onRegister({ name, email, password });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label htmlFor="name">Nama</label>
      <input id="name" type="text" value={name} onChange={onNameChange} autoComplete="name" required />
      <label htmlFor="email">Email</label>
      <input id="email" type="email" value={email} onChange={onEmailChange} autoComplete="email" required />
      <label htmlFor="password">Password (minimal 6 karakter)</label>
      <input id="password" type="password" value={password} onChange={onPasswordChange} autoComplete="new-password" minLength={6} required />
      <button type="submit" className="button button--primary">Daftar</button>
    </form>
  );
}

RegisterInput.propTypes = {
  onRegister: PropTypes.func.isRequired,
};

export default RegisterInput;
