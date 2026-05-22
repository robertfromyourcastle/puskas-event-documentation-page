import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthProvider"

function NavBar() {
    const { user, signOut, displayName } = useAuth()

    return (
        <nav>
            <Link to="/"><img src="assets\LN_Logo_Primary_Red.png" alt="" /></Link>
            {user ? (
                <>
                    <Link to="/catering">Catering</Link>
                    <Link to="/parking">Parking</Link>
                    <Link to="/wristbands">Wristbands</Link>
                    <Link to="/calendar">Calendar</Link>
                    <p>Welcome, {displayName || user.email}</p>
                    <Link onClick={signOut}>Log out</Link>
                </>
            ) : (
                <>
                    <Link to="/log-in" className="login-button">Log In</Link>
                    <Link to="/register" className="register-button">Register</Link>
                </>
            )}
        </nav>
    )
}

export default NavBar