import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import UserForm from './components/UserForm';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import { getPosts } from './services/api';

function App() {
  const [sessionUsers, setSessionUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [postsError, setPostsError] = useState('');

  const fetchPosts = useCallback(async () => {
    try {
      setLoadingPosts(true);
      setPostsError('');
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setPostsError(err.message || 'Failed to load posts.');
    } finally {
      setLoadingPosts(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    getPosts()
      .then((data) => {
        if (!ignore) {
          setPosts(data);
          setPostsError('');
        }
      })
      .catch((err) => {
        if (!ignore) {
          setPostsError(err.message || 'Failed to load posts.');
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoadingPosts(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const handleUserCreated = (newUser) => {
    setSessionUsers((prevUsers) => {
      const exists = prevUsers.some((u) => u._id === newUser._id);
      if (exists) return prevUsers;
      return [newUser, ...prevUsers];
    });
  };

  return (
    <div className="min-vh-100 bg-light">
      <Navbar />

      <main className="container py-4">
        <div className="mb-4">
          <h1 className="h4 fw-semibold text-dark mb-1">Dashboard</h1>
          <p className="text-muted small mb-0">
            Create authors and publish posts to your board.
          </p>
        </div>

        <div className="row g-4 mb-4">
          <div className="col-12 col-lg-5">
            <UserForm onUserCreated={handleUserCreated} />
          </div>
          <div className="col-12 col-lg-7">
            <PostForm authors={sessionUsers} onPostCreated={fetchPosts} />
          </div>
        </div>

        <PostList
          posts={posts}
          loading={loadingPosts}
          error={postsError}
          onRefresh={fetchPosts}
        />
      </main>
    </div>
  );
}

export default App;
