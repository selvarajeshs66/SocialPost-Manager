
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Register.css'
import API_BASE_URL from '../api'
import { toast } from 'sonner'

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  async function handleRegister(e) {
    e.preventDefault()

    try {
      const response = await fetch(
  `${API_BASE_URL}/api/auth/register`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            password: password
          })
        }
      )

      const message = await response.text()

      if (!response.ok) {
        throw new Error(message || 'Registration failed')
      }
toast.success('Account created successfully! Please login.')
     
      navigate('/')

    } catch (error) {
      console.error('Registration error:', error)
     toast.error(error.message || 'Unable to connect to server')
    }
  }

  return (
    <div className="login-page">

      <div className="login-left">
        <div className="brand">
          <span className="brand-icon">✦</span>
          <span>SocialPost</span>
        </div>

        <div className="hero-content">
          <span className="hero-tag">
            YOUR SOCIAL JOURNEY STARTS HERE
          </span>

          <h1>
            Plan. Publish.
            <span> Progress.</span>
          </h1>

          <p>
            Bring your social media workflow together.
            Create content, manage posts and stay organized
            with SocialPost.
          </p>

          <div className="hero-features">
            <div>✓ One place for all your posts</div>
            <div>✓ Simple content management</div>
            <div>✓ Stay organized and productive</div>
          </div>
        </div>

        <div className="left-footer">
          © 2026 SocialPost. All rights reserved.
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-container">

          <div className="mobile-brand">✦ SocialPost</div>

          <span className="welcome-tag">GET STARTED</span>

          <h2>Create your account</h2>

          <p className="login-subtitle">
            Join SocialPost and manage your content smarter.
          </p>

          <form onSubmit={handleRegister}>

            <div className="premium-input-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength="6"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="premium-login-button"
            >
              Create Account →
            </button>

          </form>

          <div className="login-divider">
            <span>ALREADY A MEMBER?</span>
          </div>

          <p className="signup-text">
            Already have an account?
            <Link to="/"> Sign in</Link>
          </p>

        </div>
      </div>

    </div>
  )
}

export default Register
