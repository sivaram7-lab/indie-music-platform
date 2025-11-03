import React, { useState } from 'react';
import './Auth.css';

function Auth() {
    const [isLogin, setIsLogin] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [captcha, setCaptcha] = useState('');
    const [error, setError] = useState('');

    const validateEmail = (email) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const validatePassword = (pass) =>
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/.test(pass);

    const handleSubmit = () => {
        if (!email || !password) return setError('Fill all fields');

        if (!isLogin) {
            if (name.length < 6) return setError('Name must be > 6 characters');
            if (!validateEmail(email)) return setError('Invalid email');
            if (!validatePassword(password)) return setError('Weak password');
            if (password !== confirm) return setError('Passwords do not match');
            if (captcha !== '42') return setError('Captcha incorrect');
        }

        setError('');
        alert(isLogin ? '✅ Logged in' : '✅ Signed up');
        // TODO: connect to backend
    };

    return (
        <div className="auth-page">
            <h2>{isLogin ? '🔐 Login' : '📝 Sign Up'}</h2>
            {!isLogin && (
                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            )}
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {!isLogin && (
                <>
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="What is 6 × 7?"
                        value={captcha}
                        onChange={(e) => setCaptcha(e.target.value)}
                    />
                </>
            )}
            <button onClick={handleSubmit}>{isLogin ? 'Login' : 'Sign Up'}</button>
            {error && <p className="error-msg">⚠️ {error}</p>}
            <p className="toggle-link" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Create an account' : 'Already have an account? Login'}
            </p>
        </div>
    );
}

export default Auth;
