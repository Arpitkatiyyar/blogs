import { randomUUID } from 'crypto';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Post from '../models/Post.js';
import Comment from '../models/Comment.js';

const memoryUsers = [];
const memoryPosts = [];
const memoryComments = [];

const isMongoReady = () => mongoose.connection.readyState === 1;

const hydrateMemoryUser = (userId) => memoryUsers.find((item) => item._id === userId) || null;

const hydrateMemoryComments = (postId) => memoryComments
  .filter((comment) => comment.post === postId)
  .map((comment) => ({
    ...comment,
    author: hydrateMemoryUser(comment.author)
  }));

const hydrateMemoryPost = (post) => ({
  ...post,
  author: hydrateMemoryUser(post.author),
  comments: hydrateMemoryComments(post._id)
});

export const createUser = async (userData) => {
  if (isMongoReady()) {
    return User.create(userData);
  }

  const existing = memoryUsers.find((u) => u.email === userData.email || u.username === userData.username);
  if (existing) {
    throw new Error('User already exists');
  }

  const user = {
    _id: randomUUID(),
    ...userData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  memoryUsers.push(user);
  return user;
};

export const findUserByEmail = async (email) => {
  if (isMongoReady()) {
    return User.findOne({ email });
  }
  return memoryUsers.find((u) => u.email === email);
};

export const findUserById = async (id) => {
  if (isMongoReady()) {
    return User.findById(id).select('-password');
  }
  return memoryUsers.find((u) => u._id === id);
};

export const createPost = async (postData) => {
  if (isMongoReady()) {
    return Post.create(postData);
  }

  const post = {
    _id: randomUUID(),
    ...postData,
    comments: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  memoryPosts.push(post);
  return post;
};

export const getPosts = async () => {
  if (isMongoReady()) {
    return Post.find().populate('author', 'username').populate({ path: 'comments', populate: { path: 'author', select: 'username' } });
  }

  return memoryPosts.map(hydrateMemoryPost);
};

export const getPostById = async (id) => {
  if (isMongoReady()) {
    return Post.findById(id).populate('author', 'username').populate({ path: 'comments', populate: { path: 'author', select: 'username' } });
  }

  const post = memoryPosts.find((item) => item._id === id);
  if (!post) return null;
  return hydrateMemoryPost(post);
};

export const updatePost = async (id, updateData) => {
  if (isMongoReady()) {
    const post = await Post.findById(id);
    if (!post) return null;
    Object.assign(post, updateData);
    await post.save();
    return post;
  }

  const post = memoryPosts.find((item) => item._id === id);
  if (!post) return null;
  Object.assign(post, updateData, { updatedAt: new Date().toISOString() });
  return post;
};

export const deletePost = async (id) => {
  if (isMongoReady()) {
    const post = await Post.findById(id);
    if (!post) return null;
    await Comment.deleteMany({ post: post._id });
    await post.deleteOne();
    return post;
  }

  const index = memoryPosts.findIndex((item) => item._id === id);
  if (index === -1) return null;
  memoryPosts.splice(index, 1);
  for (let i = memoryComments.length - 1; i >= 0; i -= 1) {
    if (memoryComments[i].post === id) {
      memoryComments.splice(i, 1);
    }
  }
  return true;
};

export const getCommentById = async (id) => {
  if (isMongoReady()) {
    return Comment.findById(id);
  }

  return memoryComments.find((item) => item._id === id);
};

export const createComment = async (commentData) => {
  if (isMongoReady()) {
    const comment = await Comment.create(commentData);
    await Post.findByIdAndUpdate(commentData.post, { $push: { comments: comment._id } });
    return comment;
  }

  const comment = {
    _id: randomUUID(),
    ...commentData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  memoryComments.push(comment);
  return comment;
};

export const deleteComment = async (id) => {
  if (isMongoReady()) {
    const comment = await Comment.findById(id);
    if (!comment) return null;
    await Comment.deleteOne({ _id: comment._id });
    await Post.findByIdAndUpdate(comment.post, { $pull: { comments: comment._id } });
    return comment;
  }

  const index = memoryComments.findIndex((item) => item._id === id);
  if (index === -1) return null;
  const comment = memoryComments[index];
  memoryComments.splice(index, 1);
  return comment;
};

export const findUserByUsernameOrEmail = async (value) => {
  if (isMongoReady()) {
    return User.findOne({ $or: [{ email: value }, { username: value }] });
  }
  return memoryUsers.find((u) => u.email === value || u.username === value);
};

export const getUserSafe = async (id) => {
  if (isMongoReady()) {
    return User.findById(id).select('-password');
  }
  return memoryUsers.find((u) => u._id === id);
};

export const getModelStatus = () => (isMongoReady() ? 'mongo' : 'memory');

export const getMemorySnapshot = () => ({
  users: memoryUsers.length,
  posts: memoryPosts.length,
  comments: memoryComments.length,
  commentRefs: memoryPosts.reduce((total, post) => total + (Array.isArray(post.comments) ? post.comments.length : 0), 0)
});
