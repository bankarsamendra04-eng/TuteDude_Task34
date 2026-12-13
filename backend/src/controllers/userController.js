const User = require('../models/User');
const { toCreateUserDto, toUserResponseDto } = require('../dto/userDto');

/**
 * POST /users
 * Creates a new user after validating input and checking for duplicate email.
 */
const createUser = async (req, res, next) => {
  try {
    const { name, email } = toCreateUserDto(req.body);

    if (!name || !email) {
      return res.status(400).json({
        message: 'Name and email are required.',
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: 'A user with this email already exists.',
      });
    }

    const user = await User.create({ name, email });
    return res.status(201).json(toUserResponseDto(user));
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createUser,
};
