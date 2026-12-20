const BASE_URL = 'https://forum-api.dicoding.dev/v1';
const TOKEN_KEY = 'accessToken';

function putAccessToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

function getAccessToken() {
  return localStorage.getItem(TOKEN_KEY);
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (auth) headers.Authorization = `Bearer ${getAccessToken()}`;

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await response.json();

  if (json.status !== 'success') {
    throw new Error(json.message);
  }
  return json.data;
}

// voteType: 1 = up, -1 = down, 0 = neutral
function voteSegment(voteType) {
  if (voteType === 1) return 'up-vote';
  if (voteType === -1) return 'down-vote';
  return 'neutral-vote';
}

async function register({ name, email, password }) {
  const { user } = await request('/register', { method: 'POST', body: { name, email, password } });
  return user;
}

async function login({ email, password }) {
  const { token } = await request('/login', { method: 'POST', body: { email, password } });
  return token;
}

async function getOwnProfile() {
  const { user } = await request('/users/me', { auth: true });
  return user;
}

async function getAllUsers() {
  const { users } = await request('/users');
  return users;
}

async function getAllThreads() {
  const { threads } = await request('/threads');
  return threads;
}

async function getThreadDetail(id) {
  const { detailThread } = await request(`/threads/${id}`);
  return detailThread;
}

async function createThread({ title, body, category }) {
  // Empty category is omitted so the API falls back to its default.
  const { thread } = await request('/threads', {
    method: 'POST',
    body: { title, body, category: category || undefined },
    auth: true,
  });
  return thread;
}

async function createComment({ threadId, content }) {
  const { comment } = await request(`/threads/${threadId}/comments`, {
    method: 'POST',
    body: { content },
    auth: true,
  });
  return comment;
}

function voteThread(threadId, voteType) {
  return request(`/threads/${threadId}/${voteSegment(voteType)}`, { method: 'POST', auth: true });
}

function voteComment(threadId, commentId, voteType) {
  const path = `/threads/${threadId}/comments/${commentId}/${voteSegment(voteType)}`;
  return request(path, { method: 'POST', auth: true });
}

async function getLeaderboards() {
  const { leaderboards } = await request('/leaderboards');
  return leaderboards;
}

const api = {
  putAccessToken,
  getAccessToken,
  register,
  login,
  getOwnProfile,
  getAllUsers,
  getAllThreads,
  getThreadDetail,
  createThread,
  createComment,
  voteThread,
  voteComment,
  getLeaderboards,
};

export default api;
