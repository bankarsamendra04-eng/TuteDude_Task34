function PostCard({ post }) {
  const authorName = post.user?.name || 'Unknown Author';
  const authorEmail = post.user?.email || 'No email available';
  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '';

  return (
    <article className="card shadow-sm border-0 h-100">
      <div className="card-body p-4 d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <h3 className="h5 card-title fw-semibold text-dark mb-0">
            {post.title}
          </h3>
          {formattedDate && (
            <span className="text-muted small text-nowrap">{formattedDate}</span>
          )}
        </div>

        <p className="card-text text-secondary flex-grow-1 mb-3">
          {post.content}
        </p>

        <div className="border-top pt-3 mt-auto small text-muted">
          <div className="d-flex align-items-center gap-2 mb-1">
            <i className="bi bi-person-circle text-primary" aria-hidden="true"></i>
            <span className="fw-medium text-dark">{authorName}</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-envelope text-secondary" aria-hidden="true"></i>
            <span className="text-break">{authorEmail}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
