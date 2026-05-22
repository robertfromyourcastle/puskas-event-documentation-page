import React from 'react'
import LoginForm from '../components/LoginForm'
import { useAuth } from '../context/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function LoginPage() {
    const { signInWithGoogle, signInWithCreds, reset, error } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        reset();
    }, [reset])

    const handleSubmit = async (email, password) => {
        const result = await signInWithCreds(email, password);

        if (result?.user) {
            navigate('/', { replace: true });
        }
    }

    const handleGoogleSignIn = async () => {
        const result = await signInWithGoogle();

        if (result?.user) {
            navigate('/', { replace: true });
        }
    }


    return (
        <LoginForm onSubmit={handleSubmit} onGoogleAuth={signInWithGoogle} />
    )
}

export default LoginPage