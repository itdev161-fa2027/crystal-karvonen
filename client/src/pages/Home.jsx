import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';

const categories = ['All', 'Technology', 'Lifestyle', 'Entertainment', 'Travel', 'Food', 'Sports', 'Other']; //

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('All'); //
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPosts(category); //hands category to the getPosts function to get the right posts based on the category selected
        setPosts(data);
        setError(null);
      } catch (err) {
        setError(
          'Failed to load posts. Make sure the backend server is running.',
        );
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [category]); //refetch posts when the category changes

  if (error) {
    return <div className="container error">{error}</div>;
  }

  {
    loading ? (
      <div className="loading">Loading posts...</div>
    ) : posts.length === 0 ? (
      <div className="no-posts">
        <p>No posts yet. Check back later!</p>
      </div>
    ) : (
      <div className="posts-list">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    )
  }

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>
        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
        ) : (
          <p className="auth-message">
            <Link to="/login">Login</Link> or <Link to="/register">register</Link> to create posts.
          </p>
        )}
      </div>

      <div className="category-filters">
        {categories.map((cat) => ( // 
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cat === category ? 'filter-button active' : 'filter-button'}
          >
            {cat}
          </button>
        ))}
      </div>

      {posts.length === 0 ? (
        <div className="no-posts">
          <p>No posts yet. Check back later!</p>
        </div>
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;