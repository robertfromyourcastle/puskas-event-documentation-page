import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthProvider"
import useGetData from "../utils/useGetData"

import Loading from "./Loading"

function NavBar({ onSelect }) {
    const { user, signOut, displayName } = useAuth()
    const [events, setEvents, loading] = useGetData("events", null, null)
    const [selectedEvent, setSelectedEvent] = useState("")

    useEffect(() => {
        if (events) {
            const today = Temporal.Now.plainDateISO("Europe/Budapest").toString()
            for (const event of events) {
                if (today >= event.startDate && today <= event.endDate) {
                    setSelectedEvent(event)
                    onSelect(event)
                }
            }
        }
    }, [events])

    function onSelectChange(e) {
        const eventToSelect = events.find(event => event.eventName === e.target.value)
        setSelectedEvent(eventToSelect)
        onSelect(eventToSelect)
    }

    return (
        <nav>
            <Link className="home-btn" to="/"><img src="assets\LN_Logo_Primary_Red.png" alt="" /></Link>
            {user ? (
                <>
                    <Link className="page" to="/catering">Catering</Link>
                    <Link className="page" to="/parking">Parking</Link>
                    <Link className="page" to="/wristbands">Wristbands</Link>
                    <Link className="page" to="/calendar">Calendar</Link>
                    {events ? (
                        <div className="event-selector-container">
                            <div className="event-selector-header">Event Selector</div>
                            <select name="eventSelector" id="eventSelector" value={selectedEvent?.eventName} onChange={onSelectChange}>
                                {events.map((event) => <option key={event.id} className="event-selector-option" value={event.eventName}>{event.eventName}</option>)}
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