import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';

function CommentInput({ onSubmit }) {
  const [content, onContentChange, setContent] = useInput('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (await onSubmit(content)) setContent('');
  };

  return (
    <form className="form comment-input" onSubmit={handleSubmit}>
      <label htmlFor="comment">Beri komentar</label>
      <textarea id="comment" value={content} onChange={onContentChange} rows={3} required />
      <button type="submit" className="button button--primary">Kirim</button>
    </form>
  );
}

CommentInput.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default CommentInput;
