import { useState } from "react"

function AddSchedule({ onCancel, onSubmit }) {
    const currentTime = Temporal.Now.plainTimeISO("Europe/Budapest")
    const hours = `${currentTime.hour}`
    const minutes = `${currentTime.minute}`
    const hourAndMinutes = `${hours.padStart(2, "0")}:${minutes.padStart(2, "0")}`

    const [time, setTime] = useState(hourAndMinutes)
    const [happening, setHappening] = useState("");
    const [errorMsg, setErrorMSg] = useState("");

    function handleSave(e) {
        e.preventDefault()
        setErrorMSg("")

        if (happening.trim()) {
            onSubmit(time, happening)
        } else {
            setErrorMSg("Don't forget to describe the happening!")
        }
    }

    return (
        <>
            <form onSubmit={handleSave}>
                <label htmlFor="time">Starting time:</label>
                <input type="time" name="time" id="time" value={time} onChange={(e) => setTime(e.target.value)} /><br />
                <label htmlFor="happening">Happening: </label>
                <input type="text" name="happening" id="happening" value={happening} onChange={(e) => setHappening(e.target.value)} /><br />
                {errorMsg && <div className="error-message">{errorMsg}</div>}
                <button id="saveScheduleBtn" type="submit">Save schedule</button>
            </form>
            <button id="cancelScheduleBtn" onClick={onCancel}>Cancel schedule</button><br />
        </>
    )
}

export default AddSchedule