import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const PostPage = ({ user, api }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [comment, setComment] = useState('');
  const [editing, setEditing] = useState(false);

  const loadPost = async () => {
    try {
      const res = await api.get(`/posts/${id}`);
      setPost(res.data);
      setTitle(res.data.title);
      setContent(res.data.content);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadPost();
  }, [id]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/posts/${id}`, { title, content }, { headers: { Authorization: `Bearer ${localStorage.getItem('blogToken')}` } });
      setEditing(false);
      loadPost();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/posts/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('blogToken')}` } });
      navigate('/');
    } catch (error) {
      console.error(error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/comments/${id}`, { text: comment }, { headers: { Authorization: `Bearer ${localStorage.getItem('blogToken')}` } });
      setComment('');
      loadPost();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete(`/comments/${commentId}`, { headers: { Authorization: `Bearer ${localStorage.getItem('blogToken')}` } });
      loadPost();
    } catch (error) {
      console.error(error);
    }
  };

  if (!post) return <div>Loading post...</div>;

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-8">
        {editing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded border border-slate-700 bg-slate-950 p-3" />
            <textarea value={content} onChange={(e) => setContent(e.target.value)} rows="8" className="w-full rounded border border-slate-700 bg-slate-950 p-3" />
            <div className="flex gap-3">
              <button type="submit" className="rounded bg-indigo-600 px-4 py-2">Save</button>
              <button type="button" onClick={() => setEditing(false)} className="rounded bg-slate-700 px-4 py-2">Cancel</button>
            </div>
          </form>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">{post.title}</h1>
                <p className="mt-2 text-slate-400">By {post.author?.username}</p>
              </div>
              {user && user.id === post.author?._id && (
                <div className="flex gap-3">
                  <button onClick={() => setEditing(true)} className="rounded bg-slate-700 px-4 py-2">Edit</button>
                  <button onClick={handleDelete} className="rounded bg-rose-600 px-4 py-2">Delete</button>
                </div>
              )}
            </div>
            <p className="whitespace-pre-line text-slate-300">{post.content}</p>
          </>
        )}
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-8">
        <h2 className="mb-4 text-2xl font-semibold">Comments</h2>
        {user ? (
          <form onSubmit={handleComment} className="mb-6 space-y-3">
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows="3" placeholder="Write a comment..." className="w-full rounded border border-slate-700 bg-slate-950 p-3" required />
            <button type="submit" className="rounded bg-indigo-600 px-4 py-2">Add Comment</button>
          </form>
        ) : (
          <p className="mb-6 text-slate-400">Login to add comments.</p>
        )}

        <div className="space-y-3">
          {post.comments?.map((commentItem) => (
            <div key={commentItem._id} className="rounded border border-slate-800 bg-slate-950 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-medium">{commentItem.author?.username}</span>
                {user && user.id === commentItem.author?._id && (
                  <button onClick={() => handleDeleteComment(commentItem._id)} className="text-sm text-rose-400">Delete</button>
                )}
              </div>
              <p className="text-slate-300">{commentItem.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostPage;
