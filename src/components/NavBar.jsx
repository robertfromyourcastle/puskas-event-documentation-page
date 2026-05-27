import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthProvider"

import Loading from "./Loading"

function NavBar({ eventsList, selectedEvent, onSelect }) {
    const { user, signOut, displayName } = useAuth()

    function onSelectChange(e) {
        const eventToSelect = eventsList.find(event => event.eventName === e.target.value)
        onSelect(eventToSelect)
    }

    return (
        <nav>
            <Link className="home-btn" to="/"><img src="assets\logo\LN_Logo_Primary_Red.png" alt="" /></Link>
            {user ? (
                <>
                    <Link className="page" to="/catering">Catering</Link>
                    <Link className="page" to="/parking">Parking</Link>
                    <Link className="page" to="/wristbands">Wristbands</Link>
                    <Link className="page" to="/calendar">Calendar</Link>
                    {eventsList ? (
                        <div className="event-selector-container">
                            <div className="event-selector-header">Event Selector</div>
                            <select name="eventSelector" id="eventSelector" value={selectedEvent?.eventName} onChange={onSelectChange}>
                                <option value="">-- Select an event --</option>
                                {eventsList.map((event) => <option key={event.id} className="event-selector-option" value={event.eventName}>{event.eventName}</option>)}
                            </select>
                        </div>
                    ) : (
                        <Loading />
                    )}
                    {/* <p>Welcome, {displayName || user.email}</p> */}
                    <Link className="log-out-btn" onClick={signOut}>Log out</Link>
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