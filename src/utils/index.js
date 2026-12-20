function postedAt(date) {
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 30) return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  if (days > 0) return `${days} hari lalu`;
  if (hours > 0) return `${hours} jam lalu`;
  if (minutes > 0) return `${minutes} menit lalu`;
  return 'baru saja';
}

// Thread bodies may contain HTML from other users; render them as plain text only.
function stripHtml(html) {
  const withBreaks = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p)>/gi, '\n');
  const text = new DOMParser().parseFromString(withBreaks, 'text/html').body.textContent || '';
  return text.trim();
}

function getVoteType({ upVotesBy, downVotesBy }, userId) {
  if (upVotesBy.includes(userId)) return 1;
  if (downVotesBy.includes(userId)) return -1;
  return 0;
}

// Returns new vote arrays with userId placed according to voteType.
function applyVote({ upVotesBy, downVotesBy }, userId, voteType) {
  return {
    upVotesBy: voteType === 1
      ? [...upVotesBy.filter((id) => id !== userId), userId]
      : upVotesBy.filter((id) => id !== userId),
    downVotesBy: voteType === -1
      ? [...downVotesBy.filter((id) => id !== userId), userId]
      : downVotesBy.filter((id) => id !== userId),
  };
}

export {
  postedAt, stripHtml, getVoteType, applyVote,
};
