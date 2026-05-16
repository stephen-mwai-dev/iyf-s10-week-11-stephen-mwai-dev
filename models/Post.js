const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters'],
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    minlength: [10, 'Content must be at least 10 characters']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  likes: {
    type: Number,
    default: 0
  },
  tags: [String]
}, { timestamps: true });

// Text search index
postSchema.index({ title: 'text', content: 'text' });

// Instance method to like a post
postSchema.methods.like = function() {
  this.likes += 1;
  return this.save();
};

module.exports = mongoose.model('Post', postSchema);