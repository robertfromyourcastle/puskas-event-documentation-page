import { divide } from "firebase/firestore/pipelines";
import { useState } from "react"

function NewEventForm({ onSave }) {
    const [eventName, setEventName] = useState("");
    const [startDate, setStartDate] = useState(Temporal.Now.plainDateISO('Europe/Budapest').toString());
    const [endDate, setEndDate] = useState(Temporal.Now.plainDateISO('Europe/Budapest').add({ days: 1 }).toString());
    const [nameErrorMsg, setNameErrorMsg] = useState("");
    const [dateErrorMsg, setDateErrorMsg] = useState("");

    const handleFormSubmit = (e) => {
        e.preventDefault();
        setNameErrorMsg("");
        setDateErrorMsg("");

        if (eventName.trim() === "") {
            setNameErrorMsg("Don't forget to give a name to the event!")
        }

        if (startDate > endDate) {
            setDateErrorMsg("The end date can't be before the start date!")
        }

        if (eventName.trim() && startDate < endDate) {
            onSave({ eventName, startDate, endDate })
            setEventName("")
            setStartDate(Temporal.Now.plainDateISO('Europe/Budapest').toString())
            setEndDate(Temporal.Now.plainDateISO('Europe/Budapest').add({ days: 1 }).toString())
            document.getElementById("add-new-event").close()
        }

    }

    function handleModalClose() {
        setEventName("")
        setStartDate(Temporal.Now.plainDateISO('Europe/Budapest').toString())
        setEndDate(Temporal.Now.plainDateISO('Europe/Budapest').add({ days: 1 }).toString())
        document.getElementById("add-new-event").close()
    }

    return (
        <>
            <h2>Add new event</h2>
            <form id="add-new-event-form" onSubmit={handleFormSubmit}>
                <label htmlFor="eventName">Name: </label>
                <input type="text" id="eventName" onChange={(e) => setEventName(e.target.value)} value={eventName} /><br />
                {nameErrorMsg && <div className="error-message">{nameErrorMsg}</div>}
                <label htmlFor="startDate">Start date: </label>
                <input type="date" id="startDate" onChange={(e) => setStartDate(e.target.value)} value={startDate} /><br />
                <label htmlFor="endDate">End date: </label>
                <input type="date" id="endDate" onChange={(e) => setEndDate(e.target.value)} value={endDate} /><br />
                {dateErrorMsg && <div className="error-message">{dateErrorMsg}</div>}
                <button type="submit" id="save-btn">Save</button><br />
                <button type="button" id="cancel-modal-btn" onClick={handleModalClose}>Back</button>
            </form>
        </>
    )
}

export default NewEventForm