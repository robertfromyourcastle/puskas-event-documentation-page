import { useState, useEffect } from "react"
import { Outlet } from "react-router-dom"
import useGetData from "../utils/useGetData"

import NavBar from "../components/NavBar"
import { TestPass } from "../components/TestPass"

function Layout() {
    const [selectedEvent, setSelectedEvent] = useState(null)
    const [refreshKey, setRefreshKey] = useState(0)
    const [events, setEvents, loading] = useGetData("events", null, refreshKey)

    useEffect(() => {
        if (events && selectedEvent === null || !events.includes(selectedEvent)) {
            const today = Temporal.Now.plainDateISO("Europe/Budapest").toString()
            for (const event of events) {
                if (today >= event.startDate && today <= event.endDate) {
                    setSelectedEvent(event)
                }
            }
        }
    }, [events])

    useEffect(() => {
        if (selectedEvent && events.length > 0) {
            const updated = events.find(e => e.id === selectedEvent.id)
            if (updated) {
                setSelectedEvent(updated)
            }
        }
    }, [events])


    function handleSelectedEvent(event) {
        setSelectedEvent(event)
    }

    function handleDataChange() {
        setRefreshKey(key => key + 1)
    }

    return (
        <>
            <NavBar eventsList={events} selectedEvent={selectedEvent} onSelect={handleSelectedEvent} />
            <Outlet context={{ selectedEvent, setSelectedEvent, events, setEvents, loading, handleDataChange }} />
        </>
    )
}

export default Layout