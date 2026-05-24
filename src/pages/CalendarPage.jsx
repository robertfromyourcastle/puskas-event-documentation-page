import { useEffect, useRef, useState } from 'react'
import { BASE_URL } from '../utils/globalVariables'
import { useAuth } from '../context/AuthProvider'
import useGetData from '../utils/useGetData'

import Calendar from '../components/Calendar'
import NewEventForm from '../components/NewEventForm'
import Loading from '../components/Loading'
import Drawer from '../components/Drawer'

function CalendarPage() {
    const { user } = useAuth();
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [clickedEvent, setClickedEvent] = useState(null)

    const [refreshKey, setRefreshKey] = useState(0)
    const [events, setEvents, loading] = useGetData("events", null, refreshKey)

    const drawerRef = useRef(null)

    useEffect(() => {

        const handleClickOutside = (e) => {
            if (drawerRef.current && !drawerRef.current.contains(e.target)) {
                handleDrawerClose();
            }
        }

        if (isDrawerOpen) {
            document.addEventListener("click", handleClickOutside)
        }

        return () => {
            document.removeEventListener("click", handleClickOutside)
        }
    }, [isDrawerOpen])

    function createEventCalendarStructure(startDate, endDate, eventName) {
        const eventDuration = Temporal.PlainDate.from(endDate).since(Temporal.PlainDate.from(startDate), { smallestUnit: "days" }).days + 1
        const eventDays = {}
        for (let daysToAdd = 0; daysToAdd < eventDuration; daysToAdd++) {
            eventDays[Temporal.PlainDate.from(startDate).add({ days: daysToAdd }).toString()] = {
                typeOfDay: "Type of day",
                eventName,
                schedule: {}
            }
        }

        return eventDays;
    }

    async function createNewEventPost({ eventName, startDate, endDate }) {

        const userToken = await user.getIdToken();

        const calendarObj = createEventCalendarStructure(startDate, endDate, eventName)

        const newEvent = {
            eventName,
            startDate,
            endDate,
            calendar: calendarObj,
        }

        try {
            const response = await fetch(`${BASE_URL}events.json?auth=${userToken}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newEvent)
            })

            if (response.ok) {
                const data = await response.json();
                setEvents(current => [...current, { id: data.name, ...newEvent }])
                console.log("Post successful")
            } else {
                throw new Error("Could not save the event")
            }

        } catch (error) {
            console.error(error.message)
        }
    }

    function handleDrawerOpen(date, eventDay) {
        if (isDrawerOpen) {
            setIsDrawerOpen(false);
            setClickedEvent(null)
        }

        setIsDrawerOpen(true);
        setClickedEvent({ date, ...eventDay });
    }

    function handleDrawerClose() {
        setIsDrawerOpen(false);
    }

    function handleDataChanged() {
        setRefreshKey(key => key + 1)
    }

    return (
        <>
            {loading ? (<Loading />) : (
                <>
                    <Calendar events={events} onEventClicked={handleDrawerOpen} />
                    <button command="show-modal" commandfor="add-new-event"><span className='plus-sign'>+</span> Add New Event</button>
                    <dialog id='add-new-event'>
                        <NewEventForm onSave={createNewEventPost} />
                    </dialog>
                </>
            )}
            {isDrawerOpen && <Drawer eventDay={clickedEvent} handleClose={handleDrawerClose} ref={drawerRef} onDataChange={handleDataChanged} />}
        </>
    )
}

export default CalendarPage