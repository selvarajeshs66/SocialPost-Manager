
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './CreatePost.css'
import API_BASE_URL from '../api'
import { toast } from 'sonner'

function CreatePost() {

  const [title, setTitle] = useState('')
  const [caption, setCaption] = useState('')
  const [platform, setPlatform] = useState('')
  const [status, setStatus] = useState('Draft')
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')

  function handleImageChange(e) {
    const selectedImage = e.target.files[0]

    if (selectedImage) {
      setImage(selectedImage)
      setPreview(URL.createObjectURL(selectedImage))
    }
  }

  
async function handleSubmit(e) {
  e.preventDefault()
  const token = localStorage.getItem('token')

if (!token) {
  toast.error('Please login first')
  return
}

  try {
    let imageName = ''

    // Upload image first
    if (image) {
      const formData = new FormData()
      formData.append('image', image)

     const imageResponse = await fetch(
  `${API_BASE_URL}/api/upload`,
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  }
)

      if (!imageResponse.ok) {
        throw new Error('Image upload failed')
      }

      imageName = await imageResponse.text()
    }

    // Save post details
    // Save post details
const response = await fetch(
 `${API_BASE_URL}/api/posts`,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      title,
      caption,
      platform,
      status,
      image: imageName
    })
  }
)

    if (!response.ok) {
      throw new Error('Failed to save post')
    }

   toast.success('Post saved successfully!')

    setTitle('')
    setCaption('')
    setPlatform('')
    setStatus('Draft')
    setImage(null)
    setPreview('')

  } catch (error) {
    console.error(error)
   toast.error(error.message)
  }
}

  return (
    <div className="create-post-page">

      {/* Sidebar */}
      <aside className="create-sidebar">
        <h2>✦ SocialPost</h2>

        <p className="create-menu-heading">MENU</p>

        <Link to="/dashboard" className="create-nav-item">
          ▦ Dashboard
        </Link>

        <Link to="/create-post" className="create-nav-item active">
          ＋ Create Post
        </Link>

        <Link to="/my-posts" className="create-nav-item">
          ▤ My Posts
        </Link>
      </aside>

      {/* Main section */}
      <main className="create-main">

        <header className="create-header">
          <div>
            <h1>Create New Post</h1>
            <p>Create and organize your social media content.</p>
          </div>
        </header>

        <form className="post-form" onSubmit={handleSubmit}>

          <div className="form-section">

            <h2>Post Information</h2>
            <p className="form-description">
              Enter the details of your social media post.
            </p>

            <label>Post Title</label>
            <input
              type="text"
              placeholder="Enter post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Caption</label>
            <textarea
              placeholder="Write your post caption..."
              rows="5"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              required
            />

            <label>Social Media Platform</label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              required
            >
              <option value="">Select Platform</option>
              <option value="Instagram">Instagram</option>
              <option value="Facebook">Facebook</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Twitter">X (Twitter)</option>
            </select>

            <label>Post Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>

          </div>

          {/* Image upload */}
          <div className="form-section">

            <h2>Upload Image</h2>
            <p className="form-description">
              Choose an image for your social media post.
            </p>

            <label htmlFor="post-image" className="image-upload-area">
              <span className="upload-icon">↑</span>
              <strong>Click to upload an image</strong>
              <span>PNG, JPG or JPEG</span>
            </label>

            <input
              id="post-image"
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleImageChange}
              hidden
            />

            {preview && (
              <div className="image-preview">
                <img src={preview} alt="Selected post preview" />

                <button
                  type="button"
                  onClick={() => {
                    URL.revokeObjectURL(preview)
                    setImage(null)
                    setPreview('')
                  }}
                >
                  Remove Image
                </button>
              </div>
            )}

          </div>

          <button type="submit" className="save-post-button">
            Save Post
          </button>

        </form>

      </main>
    </div>
  )
}

export default CreatePost
