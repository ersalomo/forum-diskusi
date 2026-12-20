import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';

function ThreadInput({ onSubmit }) {
  const [title, onTitleChange] = useInput('');
  const [category, onCategoryChange] = useInput('');
  const [body, onBodyChange] = useInput('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ title, category, body });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label htmlFor="title">Judul</label>
      <input id="title" type="text" value={title} onChange={onTitleChange} required />
      <label htmlFor="category">Kategori (opsional)</label>
      <input id="category" type="text" value={category} onChange={onCategoryChange} placeholder="mis. react" />
      <label htmlFor="body">Isi thread</label>
      <textarea id="body" value={body} onChange={onBodyChange} rows={8} required />
      <button type="submit" className="button button--primary">Buat thread</button>
    </form>
  );
}

ThreadInput.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default ThreadInput;
