import { useState } from "react"

const currentTime = Temporal.Now.plainTimeISO()
const hourAndMinutes = `${currentTime.hour}:${currentTime.minute}`

function AddSchedule({ onCancel, onSubmit }) {
    const [time, setTime] = useState(hourAndMinutes)
    const [happening, setHappening] = useState("");
    const [errorMsg, setErrorMSg] = useState("");

    // onsubmit(time, happening)

    return (
        <>
            <label htmlFor="time">Starting time:</label>
            <input type="time" name="time" id="time" value={time} onChange={(e) => setTime(e.target.value)} />
            <label htmlFor="happening">Happening: </label>
            <input type="text" name="happening" id="happening" value={happening} onChange={(e) => setHappening(e.target.value)} />
            <button>Save schedule</button>
            <button onClick={onCancel}>Cancel schedule</button>
        </>
    )
}

export default AddSchedule