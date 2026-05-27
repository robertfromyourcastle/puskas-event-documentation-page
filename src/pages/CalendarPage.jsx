import { useEffect, useRef, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { BASE_URL } from '../utils/globalVariables'
import { useAuth } from '../context/AuthProvider'

import Calendar from '../components/Calendar'
import NewEventForm from '../components/NewEventForm'
import Loading from '../components/Loading'
import Drawer from '../components/Drawer'
import SearchForDeleteEvent from '../components/SearchForDeleteEvent'

function CalendarPage() {
    const { user } = useAuth();
    const { events, setEvents, loading, handleDataChange } = useOutletContext()
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [clickedEvent, setClickedEvent] = useState(null)
    const [isDeleteSearch, setIsDeleteSearch] = useState(false)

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
            parking: {
                latestTemporaryPassNumber: 0
            }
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

    async function deleteEvent(id) {
        try {
            const userToken = await user.getIdToken()
            const response = await fetch(`${BASE_URL}events/${id}.json?auth=${userToken}`, {
                method: "DELETE"
            })

            if (response.ok) {
                // setEvents(current => current.filter(event => event.id !== id))
                handleDataChange()
                console.log("Delete successful")
            } else {
                throw new Error("Could not delete")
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

    function handleDeleteEvent(id) {
        deleteEvent(id)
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
                    <button className='delete-event-btn' onClick={() => setIsDeleteSearch(true)}><span className='minus-sign'>-</span>Delete Event</button>
                    {isDeleteSearch && <SearchForDeleteEvent onDelete={handleDeleteEvent} onBack={() => setIsDeleteSearch(false)} />}
                </>
            )}
            {isDrawerOpen && <Drawer eventDay={clickedEvent} handleClose={handleDrawerClose} ref={drawerRef} onDataChange={handleDataChange} />}
        </>
    )
}

export default CalendarPage