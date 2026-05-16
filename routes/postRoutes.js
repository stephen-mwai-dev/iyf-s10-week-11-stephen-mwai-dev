const express = require('express');
const router = express.Router();
const { getAllPosts, getPostById, createPost, updatePost, deletePost, likePost } = require('../controllers/postController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

router.get('/', getAllPosts);
router.get('/:id', getPostById);
router.patch('/:id/like', likePost);

router.post('/', protect, createPost);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);

// Admin only route example
router.delete('/:id/force', protect, restrictTo('admin'), (req, res) => {
  res.json({ message: 'Admin force delete (implement if needed)' });
});

module.exports = router;