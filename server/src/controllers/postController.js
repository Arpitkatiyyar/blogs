import { createPost as createPostRecord, getPosts as getAllPosts, getPostById as getPostRecord, updatePost as updatePostRecord, deletePost as deletePostRecord } from '../utils/dataStore.js';

const createPost = async (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }

  try {
    const post = await createPostRecord({ title, content, author: req.user._id });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create post', error: error.message });
  }
};

const getPosts = async (_req, res) => {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch posts', error: error.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await getPostRecord(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch post', error: error.message });
  }
};

const updatePost = async (req, res) => {
  const { title, content } = req.body;

  try {
    const post = await getPostRecord(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author._id ? post.author._id.toString() !== req.user._id.toString() : post.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });

    const updated = await updatePostRecord(req.params.id, { title: title || post.title, content: content || post.content });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update post', error: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const post = await getPostRecord(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author._id ? post.author._id.toString() !== req.user._id.toString() : post.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });

    await deletePostRecord(post._id);
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete post', error: error.message });
  }
};

export { createPost, getPosts, getPostById, updatePost, deletePost };
