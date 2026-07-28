import { createComment as createCommentRecord, deleteComment as deleteCommentRecord, getCommentById, getPostById } from '../utils/dataStore.js';

const createComment = async (req, res) => {
  const { text } = req.body;
  const { postId } = req.params;

  if (!text) {
    return res.status(400).json({ message: 'Comment text is required' });
  }

  try {
    const post = await getPostById(postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const comment = await createCommentRecord({ text, author: req.user._id, post: post._id });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create comment', error: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const comment = await getCommentById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    if (comment.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });

    await deleteCommentRecord(comment._id);
    res.json({ message: 'Comment deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete comment', error: error.message });
  }
};

export { createComment, deleteComment };
