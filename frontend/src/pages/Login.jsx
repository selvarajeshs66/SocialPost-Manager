
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'
import { useNavigate } from 'react-router-dom'
import API_BASE_URL from '../api'
import { toast } from 'sonner'

function Login() {
  const [showPassword, setShowPassword] = useState(false)

const [email, setEmail] = useState('')
const [password, setPassword] = useState('')

const navigate = useNavigate()
const handleLogin = async (e) => {
  e.preventDefault()

  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email,
        password: password
      })
    })

    if (!response.ok) {
     toast.error('Invalid email or password')
      return
    }

    const token = await response.text()

    localStorage.setItem('token', token)

    toast.success('Login successful!')

    navigate('/dashboard')

  } catch (error) {
    console.error('Login error:', error)
    toast.error('Unable to connect to the server')
  }
}

  return (
    <div className="login-page">

      {/* Left branding section */}
      <div className="login-left">
        <div className="brand">
          <span className="brand-icon">✦</span>
          <span>SocialPost</span>
        </div>

        <div className="hero-content">
          <span className="hero-tag">SOCIAL MEDIA MANAGEMENT</span>

          <h1>
            Create. Manage.
            <span> Grow.</span>
          </h1>

          <p>
            Manage all your social media posts in one place.
            Plan your content, organize your workflow and
            grow your online presence.
          </p>

          <div className="hero-features">
            <div>✓ Manage your posts</div>
            <div>✓ Organize your content</div>
            <div>✓ Track your publishing status</div>
          </div>
        </div>

        <div className="left-footer">
          © 2026 SocialPost. All rights reserved.
        </div>
      </div>

      {/* Right login section */}
      <div className="login-right">
        <div className="login-form-container">

          <div className="mobile-brand">✦ SocialPost</div>

          <span className="welcome-tag">WELCOME BACK</span>

          <h2>Sign in to your account</h2>
          <p className="login-subtitle">
            Enter your details to continue.
          </p>

          <form onSubmit={handleLogin}>

            <div className="premium-input-group">
              <label>Email Address</label>
             <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
            </div>

            <div className="premium-input-group">
              <label>Password</label>

              <div className="premium-password">
                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

             <Link to="/forgot-password">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="premium-login-button"
            >
              Sign In →
            </button>
            

          </form>

          <div className="login-divider">
            <span>NEW TO SOCIALPOST?</span>
          </div>

          <p className="signup-text">
            Don't have an account?
            <Link to="/register"> Create account</Link>
          </p>

        </div>
      </div>

    </div>
  )
}

export default Login
