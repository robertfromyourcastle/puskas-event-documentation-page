import { useState } from "react";
import AddSchedule from "./AddSchedule";


function AddNewDay({ onEventFormSubmit }) {
    const [dateOfDay, setDateOfDay] = useState(Temporal.Now.plainDateISO('Europe/Budapest').toString());
    const [typeOfDay, setTypeOfDay] = useState("");
    const [errorMsg, setErrorMSg] = useState("");

    function handleAddSchedule() {
        setIsAddSchedule(true);
    }

    function handleCancelSchedule() {
        setIsAddSchedule(false)
    }

    function handleSubmit() {
        if (typeOfDay) {
            onEventFormSubmit(dateOfDay, typeOfDay)
        } else {
            setErrorMSg("Don't forget to provide a type for the day!")
        }
    }

    return (
        <>
            <label htmlFor="dateOfDay">Date: </label>
            <input type="date" name="dateOfDay" id="dateOfDay" value={dateOfDay} onChange={(e) => setDateOfDay(e.target.value)} />
            <label htmlFor="typeOfDay">Type: </label>
            <input type="text" id="typeOfDay" name="typeOfDay" value={typeOfDay} onChange={(e) => setTypeOfDay(e.target.value)} /><br />
            {errorMsg && <div className="error-message">{errorMsg}</div>}
        </>
    )
}

export default AddNewDay