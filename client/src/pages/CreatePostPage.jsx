import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePostPage = ({ user, api }) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Both title and content are required');
      return;
    }

    try {
      const res = await api.post('/posts', { title, content }, { headers: { Authorization: `Bearer ${localStorage.getItem('blogToken')}` } });
      navigate(`/post/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    }
  };

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-slate-800 bg-slate-900 p-8">
      <h1 className="mb-6 text-2xl font-semibold">Create Post</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full rounded border border-slate-700 bg-slate-950 p-3" required />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows="8" placeholder="Write your post..." className="w-full rounded border border-slate-700 bg-slate-950 p-3" required />
        {error && <p className="text-sm text-rose-400">{error}</p>}
        <button type="submit" className="rounded bg-indigo-600 px-4 py-2">Publish</button>
      </form>
    </div>
  );
};

export default CreatePostPage;
