
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './EditPost.css'
import API_BASE_URL from '../api'
import { toast } from 'sonner'

function EditPost() {

  const { id } = useParams()

  const [post, setPost] = useState(null)
  const [newImage, setNewImage] = useState(null)
  const [preview, setPreview] = useState('')

  useEffect(() => {

    async function fetchPost() {
      try {
       const token = localStorage.getItem('token')

const response = await fetch(
  `${API_BASE_URL}/api/posts/${id}`,
  {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }
)

        if (!response.ok) {
          throw new Error('Post not found')
        }

        const data = await response.json()
        setPost(data)

      } catch (error) {
        console.error(error)
      }
    }

    fetchPost()

  }, [id])


async function handleUpdate(e) {
  e.preventDefault()
  const token = localStorage.getItem('token')

if (!token) {
  toast.error('Please login first')
  return
}

  try {
    let imageName = post.image || ''

    // Step 1: Upload the new image
    if (newImage) {
      const formData = new FormData()
      formData.append('image', newImage)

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

    // Step 2: Update post details in MySQL
    const updatedPost = {
      ...post,
      image: imageName
    }

    const response = await fetch(
 `${API_BASE_URL}/api/posts/${id}`,
  {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(updatedPost)
  }
)

    if (!response.ok) {
      throw new Error('Failed to update post')
    }

    setPost(updatedPost)
    setNewImage(null)

    toast.success('Post updated successfully!')

  } catch (error) {
    console.error(error)
    toast.error(error.message)
  }
}
if (!post) {
  return <h2>Loading post...</h2>
}


return (
  <div className="edit-page">
    <div className="edit-container">

      <h1>Edit Post</h1>
      <p>Update your social media content.</p>

      <form className="edit-form" onSubmit={handleUpdate}>

        <label>Post Title</label>
        <input
          type="text"
          value={post.title}
          onChange={(e) =>
            setPost({ ...post, title: e.target.value })
          }
        />

        <label>Caption</label>
        <textarea
          value={post.caption}
          onChange={(e) =>
            setPost({ ...post, caption: e.target.value })
          }
        />
        <label>Post Image</label>

{(preview || post.image) && (
 <img
  src={
    preview ||
    (post.image.startsWith('http')
      ? post.image
      : `${API_BASE_URL}/uploads/${encodeURIComponent(post.image)}`)
  }
  alt="Post preview"
  className="edit-image-preview"
/>
)}

<input
  type="file"
  accept="image/png,image/jpeg"
  onChange={(e) => {
    const file = e.target.files[0]

    if (file) {
      setNewImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }}
/>

        <label>Platform</label>
        <select
          value={post.platform}
          onChange={(e) =>
            setPost({ ...post, platform: e.target.value })
          }
        >
          <option value="Instagram">Instagram</option>
          <option value="Facebook">Facebook</option>
          <option value="YouTube">YouTube</option>
          <option value="LinkedIn">LinkedIn</option>
        </select>

        <label>Status</label>
        <select
          value={post.status}
          onChange={(e) =>
            setPost({ ...post, status: e.target.value })
          }
        >
          <option value="Draft">Draft</option>
          <option value="Published">Published</option>
        </select>

        <button type="submit">Update Post</button>

      </form>
    </div>
  </div>
)


 
}
export default EditPost
