// models/Post.js
import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  body: {
    type: String,
    required: true,
  },
  createDate: {
    type: Date,
    default: Date.now,
  },
  category: {
  type: String,
  enum: [ 'Technology', 'Lifestyle', 'Entertainment', 'Travel', 'Food', 'Sports', 'Other', 'Uncategorized' ],
  default: 'Uncategorized',
  },

});

const Post = mongoose.model('Post', PostSchema);
export default Post;
