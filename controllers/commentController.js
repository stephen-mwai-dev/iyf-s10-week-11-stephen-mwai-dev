const Comment = require('../models/Comment');
const Post = require('../models/Post');

// @route   GET /api/posts/:postId/comments
const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'username')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (error) {
    next(error);
  }
};

// @route   POST /api/posts/:postId/comments
const createComment = async (req, res, next) => {
  try {
    const { content } = req.body;
    const postId = req.params.postId;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const comment = await Comment.create({
      content,
      author: req.user.id,
      post: postId
    });
    await comment.populate('author', 'username');

    res.status(201).json(comment);
  } catch (error) {
    next(error);
  }
};

// @route   DELETE /api/posts/:postId/comments/:commentId
const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });

    if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'You can only delete your own comments' });
    }

    await comment.deleteOne();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = { getComments, createComment, deleteComment };