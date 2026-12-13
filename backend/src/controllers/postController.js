const mongoose = require('mongoose');
const Post = require('../models/Post');
const User = require('../models/User');
const { toCreatePostDto, toPostResponseDto } = require('../dto/postDto');

/**
 * POST /posts
 * Creates a new post linked to an existing User ObjectId.
 */
const createPost = async (req, res, next) => {
  try {
    const { title, content, user } = toCreatePostDto(req.body);

    if (!title || !content || !user) {
      return res.status(400).json({
        message: 'Title, content, and user ID are required.',
      });
    }

    if (!mongoose.Types.ObjectId.isValid(user)) {
      return res.status(400).json({
        message: 'Invalid user ID format.',
      });
    }

    const existingUser = await User.findById(user);
    if (!existingUser) {
      return res.status(404).json({
        message: 'Referenced user does not exist.',
      });
    }

    const post = await Post.create({
      title,
      content,
      user: existingUser._id,
    });

    return res.status(201).json(toPostResponseDto(post));
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /posts
 * Retrieves all posts with populated user name and email.
 */
const getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    return res.status(200).json(posts.map(toPostResponseDto));
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createPost,
  getPosts,
};
