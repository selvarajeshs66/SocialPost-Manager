
import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import './Login.css'
import API_BASE_URL from '../api'
import { toast } from 'sonner'

function ResetPassword() {

  const [searchParams] = useSearchParams()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const token = searchParams.get('token')

  async function handleReset(e) {
    e.preventDefault()
    setMessage('')

    if (!token) {
      setMessage('Invalid or missing reset link.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    if (password.length < 8) {
      setMessage('Password must contain at least 8 characters.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
       `${API_BASE_URL}/api/auth/reset-password`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            token: token,
            newPassword: password
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Password reset failed.')
      }

     toast.success('Password reset successfully! Please login.')
      navigate('/')

    } catch (error) {
      console.error('Password reset error:', error)
      setMessage(error.message || 'Unable to reset password.')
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
            ACCOUNT SECURITY
          </span>

          <h1>
            Secure.
            <span> Your Account.</span>
          </h1>

          <p>
            Create a new password and continue
            managing your social media content.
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
            RESET PASSWORD
          </span>

          <h2>Create new password</h2>

          <p className="login-subtitle">
            Enter your new password below.
          </p>

          <form onSubmit={handleReset}>

            <div className="premium-input-group">
              <label>New Password</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength="8"
                required
              />
            </div>

            <div className="premium-input-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength="8"
                required
              />
            </div>

            <button
              type="submit"
              className="premium-login-button"
              disabled={loading || !token}
            >
              {loading ? 'Updating...' : 'Reset Password →'}
            </button>

          </form>

          {message && (
            <p className="login-subtitle" role="alert">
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

export default ResetPassword
