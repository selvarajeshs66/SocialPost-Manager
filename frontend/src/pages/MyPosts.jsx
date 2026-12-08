
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './MyPosts.css'
import API_BASE_URL from '../api'
import { toast } from 'sonner'

const API_URL = `${API_BASE_URL}/api/posts`

function MyPosts() {
  const [posts, setPosts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadPosts() {
    try {
      setLoading(true)
      setError('')

     const token = localStorage.getItem('token')

const response = await fetch(API_URL, {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})

      if (!response.ok) {
        throw new Error('Unable to load posts')
      }

      const data = await response.json()
      setPosts(data)

    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  async function deletePost(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this post?'
    )

    if (!confirmDelete) return

    try {
      const token = localStorage.getItem('token')

const response = await fetch(`${API_URL}/${id}`, {
  method: 'DELETE',
  headers: {
    'Authorization': `Bearer ${token}`
  }
})

      if (!response.ok) {
        throw new Error('Unable to delete post')
      }

      loadPosts()

    } catch (error) {
      toast.error(error.message)
    }
  }

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || post.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="myposts-page">

      <aside className="myposts-sidebar">
        <h2>✦ SocialPost</h2>

        <p className="myposts-menu-heading">MENU</p>

        <Link to="/dashboard" className="myposts-nav-item">
          ▦ Dashboard
        </Link>

        <Link to="/create-post" className="myposts-nav-item">
          ＋ Create Post
        </Link>

        <Link to="/my-posts" className="myposts-nav-item active">
          ▤ My Posts
        </Link>

        <Link to="/" className="myposts-nav-item logout">
          ↪ Logout
        </Link>
      </aside>

      <main className="myposts-main">

        <header className="myposts-header">
          <div>
            <h1>My Posts</h1>
            <p>Manage all your social media content.</p>
          </div>

          <Link to="/create-post" className="myposts-create-button">
            + Create Post
          </Link>
        </header>

        <section className="myposts-content">

          <div className="myposts-filters">
            <input
              type="text"
              placeholder="Search posts by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>
          </div>

          {loading && <p>Loading posts...</p>}

          {error && <p className="myposts-error">{error}</p>}

          {!loading && !error && filteredPosts.length === 0 && (
            <div className="myposts-empty">
              <h2>No posts found</h2>
              <p>Create your first post to get started.</p>
              <Link to="/create-post">Create Post</Link>
            </div>
          )}

          <div className="myposts-grid">
            {filteredPosts.map((post) => (
              <article className="mypost-card" key={post.id}>
                
        {post.image && (
         <img
  className="mypost-image"
  src={
    post.image.startsWith('http')
      ? post.image
      : `${API_BASE_URL}/uploads/${encodeURIComponent(post.image)}`
  }
  alt={post.title}
/>
        )}


                <div className="mypost-card-header">
                  <span>{post.platform}</span>

                  <span className={
                    post.status === 'Published'
                      ? 'status-published'
                      : 'status-draft'
                  }>
                    {post.status}
                  </span>
                </div>

                <h3>{post.title}</h3>

                <p>{post.caption}</p>

                <div className="mypost-actions">
                 <Link
                  to={`/edit-post/${post.id}`}
                  className="edit-button"
                >
                  Edit
                </Link>

                  <button
                    type="button"
                    onClick={() => deletePost(post.id)}
                  >
                    Delete
                  </button>
                </div>

              </article>
            ))}
          </div>

        </section>

      </main>
    </div>
  )
}

export default MyPosts
