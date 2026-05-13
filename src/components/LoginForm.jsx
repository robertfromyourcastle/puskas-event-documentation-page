import React from 'react'
import { useState } from 'react'


function LoginForm({ onSubmit, onGoogleAuth }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const handleSubmit = async (e) => {
        e.preventDefault()
        await onSubmit(email, password)
    }

    return (
        <section className="login-card">
            <div className="login-intro">
                <h1>Welcome back</h1>
                <p>Login to manage your shopping lists</p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
                <label className="field-line" htmlFor="login-email">
                    <span>Email Address</span>
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                    />
                </label>

                <label className="field-line field-with-icon" htmlFor="login-password">
                    <span>Password</span>
                    <input
                        onChange={(e) => setPassword(e.target.value)}
                        id="login-password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                    />
                </label>

                <button className="login-submit" type="submit">
                    <span>Login</span>
                </button>
            </form>

            <div className="divider">
                <span>OR CONTINUE WITH</span>
            </div>

            <div className="social-actions">
                <button type="button" onClick={onGoogleAuth}>
                    <span className="google-mark" aria-hidden="true" />
                    Google
                </button>
            </div>

            <p className="signup-note">
                Don't have an account? <a href="/register">Sign up for free</a>
            </p>
        </section>
    )
}

export default LoginForm
