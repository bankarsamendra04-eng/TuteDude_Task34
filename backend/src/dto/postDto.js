/**
 * Extracts and normalizes incoming request data for creating a post.
 */
const toCreatePostDto = (body = {}) => ({
  title: typeof body.title === 'string' ? body.title.trim() : '',
  content: typeof body.content === 'string' ? body.content.trim() : '',
  user: typeof body.user === 'string' ? body.user.trim() : body.user,
});

/**
 * Formats a Post document (populated or unpopulated) for API responses.
 */
const toPostResponseDto = (post) => ({
  _id: post._id,
  title: post.title,
  content: post.content,
  user:
    post.user && typeof post.user === 'object' && post.user.name !== undefined
      ? {
          _id: post.user._id,
          name: post.user.name,
          email: post.user.email,
        }
      : post.user,
  createdAt: post.createdAt,
});

module.exports = {
  toCreatePostDto,
  toPostResponseDto,
};
