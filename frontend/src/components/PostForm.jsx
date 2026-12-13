import { useState } from 'react';
import { createPost } from '../services/api';

function PostForm({ authors, onPostCreated }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Use the user's explicit selection, or default to the latest session author
  const effectiveUserId =
    selectedUserId || (authors.length > 0 ? authors[0]._id : '');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!effectiveUserId) {
      setError('Please create and select an author first.');
      return;
    }

    if (!trimmedTitle || !trimmedContent) {
      setError('Please enter both post title and post content.');
      return;
    }

    try {
      setSubmitting(true);
      await createPost({
        title: trimmedTitle,
        content: trimmedContent,
        user: effectiveUserId,
      });

      setTitle('');
      setContent('');
      setSuccess('Post published successfully.');
      onPostCreated();
    } catch (err) {
      setError(err.message || 'Failed to create post.');
    } finally {
      setSubmitting(false);
    }
  };

  const hasAuthors = authors.length > 0;

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-header bg-white border-bottom py-3 px-4">
        <h2 className="h6 fw-semibold mb-0 d-flex align-items-center gap-2 text-dark">
          <i className="bi bi-pencil-square text-primary" aria-hidden="true"></i>
          <span>Create Post</span>
        </h2>
      </div>

      <div className="card-body p-4">
        {!hasAuthors && (
          <div className="alert alert-light border text-secondary py-2 small" role="alert">
            <i className="bi bi-info-circle text-primary me-2" aria-hidden="true"></i>
            Create a user first to select an author for your post.
          </div>
        )}

        {error && (
          <div className="alert alert-danger py-2 small" role="alert">
            <i className="bi bi-exclamation-triangle me-2" aria-hidden="true"></i>
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success py-2 small" role="alert">
            <i className="bi bi-check-circle me-2" aria-hidden="true"></i>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="post-author" className="form-label small fw-medium text-secondary">
              Author
            </label>
            <select
              id="post-author"
              className="form-select"
              value={effectiveUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              disabled={!hasAuthors || submitting}
              required
            >
              {!hasAuthors ? (
                <option value="">No authors available</option>
              ) : (
                <>
                  <option value="">Select an author</option>
                  {authors.map((author) => (
                    <option key={author._id} value={author._id}>
                      {author.name} ({author.email})
                    </option>
                  ))}
                </>
              )}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="post-title" className="form-label small fw-medium text-secondary">
              Post Title
            </label>
            <input
              id="post-title"
              type="text"
              className="form-control"
              placeholder="Enter post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={submitting}
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="post-content" className="form-label small fw-medium text-secondary">
              Post Content
            </label>
            <textarea
              id="post-content"
              className="form-control"
              rows="3"
              placeholder="Write your post content..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={submitting}
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 fw-medium"
            disabled={!hasAuthors || !effectiveUserId || submitting}
          >
            {submitting ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Publishing Post...
              </>
            ) : (
              <>
                <i className="bi bi-send me-2" aria-hidden="true"></i>
                Publish Post
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostForm;
