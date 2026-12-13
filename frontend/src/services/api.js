const API_BASE_URL = 'https://postboard-681i.onrender.com';

/**
 * Helper to perform fetch requests and handle JSON responses/errors uniformly.
 */
async function request(path, options = {}) {
  const baseUrl = API_BASE_URL.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const response = await fetch(`${baseUrl}${normalizedPath}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `Request failed with status ${response.status}`);
  }

  return data;
}

export function createUser(userData) {
  return request('/users', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
}

export function createPost(postData) {
  return request('/posts', {
    method: 'POST',
    body: JSON.stringify(postData),
  });
}

export function getPosts() {
  return request('/posts');
}
