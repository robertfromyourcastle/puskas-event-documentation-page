import RegForm from '../components/RegForm'
import { useAuth } from '../context/AuthProvider';
import { useEffect } from 'react';

function RegisterPage() {
    const { signInWithGoogle, signUpWithCreds, reset, error, setDisplayName } = useAuth();

    useEffect(() => {
        reset();
    }, [reset])

    const handleSubmit = async (email, password, displayName) => {
        const userCredential = await signUpWithCreds(email, password);
        await updateProfile(userCredential.user, {
            displayName
        });
        setDisplayName(displayName);
    };


    return (
        <div>
            <RegForm onSubmit={handleSubmit} onGoogleSignIn={signInWithGoogle} />
        </div>
    )
}

export default RegisterPage