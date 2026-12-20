import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import ThreadDetail from '../components/ThreadDetail';
import CommentsList from '../components/CommentsList';
import CommentInput from '../components/CommentInput';
import {
  asyncReceiveThreadDetail, asyncAddComment, asyncVoteThreadDetail, asyncVoteComment,
} from '../states/threadDetail/action';

function DetailPage() {
  const { id } = useParams();
  const threadDetail = useSelector((states) => states.threadDetail);
  const authUser = useSelector((states) => states.authUser);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncReceiveThreadDetail(id));
  }, [id, dispatch]);

  if (!threadDetail) {
    return null;
  }

  return (
    <section className="page">
      <ThreadDetail
        {...threadDetail}
        authUserId={authUser?.id}
        onVote={(voteType) => dispatch(asyncVoteThreadDetail(voteType))}
      />
      {authUser ? (
        <CommentInput
          onSubmit={(content) => dispatch(asyncAddComment({ threadId: id, content }))}
        />
      ) : (
        <p className="notice">
          <Link to="/login">Masuk</Link>
          {' '}
          untuk ikut berkomentar.
        </p>
      )}
      <CommentsList
        comments={threadDetail.comments}
        authUserId={authUser?.id}
        onVote={(commentId, voteType) => dispatch(asyncVoteComment(commentId, voteType))}
      />
    </section>
  );
}

export default DetailPage;
