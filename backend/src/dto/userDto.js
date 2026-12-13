/**
 * Extracts and normalizes incoming request data for creating a user.
 */
const toCreateUserDto = (body = {}) => ({
  name: typeof body.name === 'string' ? body.name.trim() : '',
  email: typeof body.email === 'string' ? body.email.trim().toLowerCase() : '',
});

/**
 * Formats a User document for API responses.
 */
const toUserResponseDto = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
});

module.exports = {
  toCreateUserDto,
  toUserResponseDto,
};
