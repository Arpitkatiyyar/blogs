import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const HomePage = ({ user, api }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const res = await api.get('/posts');
      setPosts(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Latest Posts</h1>
          <p className="mt-2 text-slate-400">Browse articles and join the conversation.</p>
        </div>
        {!user && (
          <Link to="/register" className="rounded bg-indigo-600 px-4 py-2">Create account</Link>
        )}
      </div>

      {loading ? (
        <div>Loading posts...</div>
      ) : posts.length === 0 ? (
        <div className="rounded border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">No posts yet. Be the first to share something.</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <div key={post._id} className="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-xl font-semibold">{post.title}</h2>
                <span className="text-sm text-slate-400">by {post.author?.username || 'Unknown'}</span>
              </div>
              <p className="mb-4 line-clamp-4 text-slate-300">{post.content}</p>
              <div className="flex items-center justify-between">
                <Link to={`/post/${post._id}`} className="text-indigo-400 hover:text-indigo-300">Read more →</Link>
                <span className="text-sm text-slate-500">{post.comments?.length || 0} comments</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
