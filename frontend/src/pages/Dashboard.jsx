import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Dashboard.css'
import PostStatusChart from '../components/PostStatusChart'
import API_BASE_URL from '../api'

function Dashboard() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
  async function fetchPosts() {
    try {
     const token = localStorage.getItem('token')

const response = await fetch(
  `${API_BASE_URL}/api/posts`,
  {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  }
)

      if (!response.ok) {
        throw new Error('Failed to fetch posts')
      }

      const data = await response.json()
      setPosts(data)

    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  fetchPosts()
}, [])
const totalPosts = posts.length

const draftPosts = posts.filter(
  (post) => post.status === 'Draft'
).length

const publishedPosts = posts.filter(
  (post) => post.status === 'Published'
).length
const instagramPosts = posts.filter(
  (post) => post.platform === 'Instagram'
).length

const facebookPosts = posts.filter(
  (post) => post.platform === 'Facebook'
).length

const youtubePosts = posts.filter(
  (post) => post.platform === 'YouTube'
).length

const linkedinPosts = posts.filter(
  (post) => post.platform === 'LinkedIn'
).length
  return (
    
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="dashboard-brand">
          ✦ SocialPost
        </div>

        <p className="sidebar-heading">MENU</p>

        <nav className="sidebar-nav">
          <Link to="/dashboard" className="nav-item active">
            <span>▦</span> Dashboard
          </Link>

          <Link to="/create-post" className="nav-item">
            <span>＋</span> Create Post
          </Link>

          <Link to="/my-posts" className="nav-item">
            <span>▤</span> My Posts
          </Link>
        </nav>

        <div className="sidebar-bottom">
  <Link
    to="/"
    className="nav-item"
    onClick={() => {
      localStorage.removeItem('token')
    }}
  >
    <span>↪</span> Logout
  </Link>
</div>
      </aside>

      {/* Main content */}
      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your content overview.</p>
          </div>

          <div className="profile">
            <div className="profile-avatar">U</div>
            <span>User</span>
          </div>
        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">▤</div>
            <p>Total Posts</p>
            <h2>{totalPosts}</h2>
            <span>All your posts</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">◷</div>
            <p>Draft Posts</p>
            <h2>{draftPosts}</h2>
            <span>Posts in progress</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Published Posts</p>
            <h2>{publishedPosts}</h2>
            <span>Successfully published</span>
          </div>

        </section>

{/* Platform Distribution */}
<section className="platform-section">
  <h2>Platform Distribution</h2>
  <p>Your posts across social media platforms</p>

  <div className="platform-grid">

    <div className="platform-card">
      <h3>Instagram</h3>
      <h2>{instagramPosts}</h2>
      <p>Total posts</p>
    </div>

    <div className="platform-card">
      <h3>Facebook</h3>
      <h2>{facebookPosts}</h2>
      <p>Total posts</p>
    </div>

    <div className="platform-card">
      <h3>YouTube</h3>
      <h2>{youtubePosts}</h2>
      <p>Total posts</p>
    </div>

    <div className="platform-card">
      <h3>LinkedIn</h3>
      <h2>{linkedinPosts}</h2>
      <p>Total posts</p>
    </div>

  </div>
</section>

{/* Post Status Analytics */}
<section className="status-chart-section">
  <PostStatusChart
    draftPosts={draftPosts}
    publishedPosts={publishedPosts}
  />
</section>

        {/* Empty state */}
        <section className="recent-posts">
          <div className="section-header">
            <div>
              <h2>Recent Posts</h2>
              <p>Your latest social media content</p>
            </div>

           <div className="recent-actions">
  <Link to="/my-posts" className="view-all-button">
    View All →
  </Link>

  <Link to="/create-post" className="create-button">
    + Create Post
  </Link>
</div>
          </div>

          
{loading ? (
  <p>Loading recent posts...</p>
) : posts.length === 0 ? (
  <div className="empty-state">
    <div className="empty-icon">▤</div>
    <h3>No posts yet</h3>
    <p>Start creating your first social media post.</p>
    <Link to="/create-post" className="empty-button">
      Create Your First Post
    </Link>
  </div>
) : (
  <div className="recent-posts-grid">
    {posts.slice(0, 3).map((post) => (
      <div className="recent-post-card" key={post.id}>
        {post.image && (
          <img
  src={
    post.image.startsWith('http')
      ? post.image
      : `${API_BASE_URL}/uploads/${encodeURIComponent(post.image)}`
  }
  alt={post.title}
/>
        )}

       <h3>{post.title}</h3>

<p>{post.caption}</p>

<div className="post-card-badges">
  <span className="platform-badge">{post.platform}</span>
  <span className={`status-badge ${post.status?.toLowerCase()}`}>
    {post.status}
  </span>
</div>

<Link to={`/edit-post/${post.id}`} className="edit-post-button">
  Edit Post
</Link>
      </div>
    ))}
  </div>
)}

        </section>

      </main>
    </div>
  )
}

export default Dashboard
