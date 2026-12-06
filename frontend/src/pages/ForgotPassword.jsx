
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'
import API_BASE_URL from '../api'

function ForgotPassword() {

  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/forgot-password`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Request failed')
      }

      setMessage(data.message)

    } catch (error) {
      console.error(error)
      setMessage('Unable to process your request. Please try again.')
    } finally {
      setLoading(false)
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
            ACCOUNT RECOVERY
          </span>

          <h1>
            Recover.
            <span> Reset. Continue.</span>
          </h1>

          <p>
            Forgot your password?
            Don't worry. We'll help you get back
            to managing your social media content.
          </p>
        </div>

        <div className="left-footer">
          © 2026 SocialPost. All rights reserved.
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-container">

          <div className="mobile-brand">✦ SocialPost</div>

          <span className="welcome-tag">
            FORGOT PASSWORD
          </span>

          <h2>Reset your password</h2>

          <p className="login-subtitle">
            Enter your registered email address.
            We'll send you a password reset link.
          </p>

          <form onSubmit={handleSubmit}>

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

            <button
              type="submit"
              className="premium-login-button"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Reset Link →'}
            </button>

          </form>

          {message && (
            <p className="login-subtitle" role="status">
              {message}
            </p>
          )}

          <p className="signup-text">
            Remember your password?
            <Link to="/"> Sign in</Link>
          </p>

        </div>
      </div>

    </div>
  )
}

export default ForgotPassword
