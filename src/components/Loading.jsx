import LoadingBar from 'react-redux-loading-bar';

function Loading() {
  return (
    <div className="loading">
      <LoadingBar style={{ backgroundColor: 'var(--accent)', height: '3px' }} />
    </div>
  );
}

export default Loading;
