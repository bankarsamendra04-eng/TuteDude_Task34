import PostCard from './PostCard';

function PostList({ posts, loading, error, onRefresh }) {
  return (
    <section aria-labelledby="posts-heading">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h2 id="posts-heading" className="h5 fw-semibold mb-0 d-flex align-items-center gap-2 text-dark">
          <i className="bi bi-collection text-primary" aria-hidden="true"></i>
          <span>Recent Posts</span>
        </h2>

        <button
          type="button"
          className="btn btn-outline-secondary btn-sm fw-medium"
          onClick={onRefresh}
          disabled={loading}
        >
          <i className="bi bi-arrow-clockwise me-1" aria-hidden="true"></i>
          Refresh Posts
        </button>
      </div>

      {loading && (
        <div className="card border-0 shadow-sm p-4 text-center">
          <div className="d-flex justify-content-center align-items-center gap-2 text-muted">
            <div className="spinner-border spinner-border-sm text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span>Loading posts...</span>
          </div>
        </div>
      )}

      {!loading && error && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
          <span>
            <i className="bi bi-exclamation-triangle me-2" aria-hidden="true"></i>
            {error}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={onRefresh}
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="card border-0 shadow-sm p-5 text-center text-muted">
          <i className="bi bi-inbox fs-2 mb-2 text-secondary" aria-hidden="true"></i>
          <p className="mb-0">No posts yet. Create your first post to get started.</p>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="row g-3">
          {posts.map((post) => (
            <div key={post._id} className="col-12 col-md-6">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default PostList;
