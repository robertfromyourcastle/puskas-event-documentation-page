import { useState } from "react"
import { Outlet } from "react-router-dom"

import NavBar from "../components/NavBar"

function Layout() {
    const [selectedEvent, setSelectedEvent] = useState(null)

    function handleSelectedEvent(event) {
        setSelectedEvent(event)
    }

    return (
        <>
            <NavBar onSelect={handleSelectedEvent} />
            <Outlet context={{ selectedEvent, setSelectedEvent }} />
        </>
    )
}

export default Layout