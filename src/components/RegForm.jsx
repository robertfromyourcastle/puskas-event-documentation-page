import React from 'react'
import { useState } from 'react'
import emailIcon from '../assets/email.svg'
import passwordIcon from '../assets/password.svg'
import userIcon from '../assets/user.svg'


function RegForm({ onSubmit, onGoogleAuth }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [displayName, setDisplayName] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState("");


    const handleSubmit = (e) => {
        e.preventDefault()
        if (password !== confirmPassword) {
            setError("Passwords do not match")
            return
        }
        onSubmit(email, password, displayName)
    }
    return (
        <section className="register-card">
            <div className="register-intro">
                <h2>Create an account</h2>
                <p>Start your journey to better organization today.</p>
            </div>

            <form className="register-form" onSubmit={handleSubmit}>
                <label className="register-field" htmlFor="register-name">
                    <span>Display Name</span>
                    <div className="register-input-line">
                        <img className="field-icon" src={userIcon} alt="" aria-hidden="true" />
                        <input
                            onChange={(e) => setDisplayName(e.target.value)}
                            id="register-name"
                            name="name"
                            type="text"
                            placeholder="John Doe"
                            autoComplete="name"
                        />
                    </div>
                </label>

                <label className="register-field" htmlFor="register-email">
                    <span>Email Address</span>
                    <div className="register-input-line">
                        <img className="field-icon" src={emailIcon} alt="" aria-hidden="true" />
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            id="register-email"
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            autoComplete="email"
                        />
                    </div>
                </label>

                <label className="register-field" htmlFor="register-password">
                    <span>Password</span>
                    <div className="register-input-line">
                        <img className="field-icon" src={passwordIcon} alt="" aria-hidden="true" />
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            id="register-password"
                            name="password"
                            type="password"
                            placeholder="********"
                            autoComplete="new-password"
                        />
                    </div>
                </label>

                <label className="register-field" htmlFor="register-confirm-password">
                    <span>Confirm Password</span>
                    <div className="register-input-line">
                        <img className="field-icon" src={passwordIcon} alt="" aria-hidden="true" />
                        <input
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            id="register-confirm-password"
                            name="confirmPassword"
                            type="password"
                            placeholder="********"
                            autoComplete="new-password"
                        />
                    </div>
                    {error && <p className="register-error">{error}</p>}
                </label>

                <button className="register-submit" type="submit">
                    Create Account
                </button>
            </form>

            <div className="register-divider">
                <span>Or continue with</span>
            </div>

            <div className="register-social-actions">
                <button type="button" onClick={onGoogleAuth}>
                    <span className="google-square" aria-hidden="true" />
                    Google
                </button>
            </div>

            <p className="register-login-note">
                Already have an account? <a href="/login">Login</a>
            </p>
        </section>
    )
}

export default RegForm