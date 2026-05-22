import { useState } from 'react'
import { BASE_URL } from '../utils/globalVariables'
import Calendar from '../components/Calendar'
import NewEventForm from '../components/NewEventForm'
import useGetData from '../utils/useGetData'
import { useAuth } from '../context/AuthProvider'

function CalendarPage() {
    const { user } = useAuth();
    const [events, setEvents, loading] = useGetData("events", null)

    function createEventCalendarStructure(startDate, endDate) {
        const eventDuration = Temporal.PlainDate.from(endDate).since(Temporal.PlainDate.from(startDate), { smallestUnit: "days" }).days + 1
        const eventDays = {}
        for (let daysToAdd = 0; daysToAdd < eventDuration; daysToAdd++) {
            eventDays[Temporal.PlainDate.from(startDate).add({ days: daysToAdd }).toString()] = {
                typeOfDay: "",
                schedule: {}
            }
        }

        return eventDays;
    }

    async function createNewEventPost({ eventName, startDate, endDate }) {

        const userToken = await user.getIdToken();

        const calendarObj = createEventCalendarStructure(startDate, endDate)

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

    return (
        <>
            <Calendar />
            <button command="show-modal" commandfor="add-new-event">Add New Event</button>
            <dialog id='add-new-event'>
                <NewEventForm onSave={createNewEventPost} />
            </dialog>
        </>
    )
}

export default CalendarPage