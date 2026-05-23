import { useEffect, useState, forwardRef } from "react"
import { convertData, dateToRenderWithAbbr, daysHeader, monthNumToAbbrName } from "../utils/globalVariables";
import { useAuth } from "../context/AuthProvider";
import { BASE_URL } from "../utils/globalVariables";
import AddSchedule from "./AddSchedule";

const currentTime = Temporal.Now.plainTimeISO("Europe/Budapest")
const today = Temporal.Now.plainDateISO("Europe/Budapest")

const Drawer = forwardRef(function Drawer({ eventDay, handleClose, onTypeChange, onAddSchedule }, ref) {
    const { date, id, typeOfDay, eventName, schedule } = eventDay

    const { user } = useAuth()

    const dateToRender = dateToRenderWithAbbr(date);
    const [typeOfDayToRender, setTypeOfDayToRender] = useState(typeOfDay);
    const [scheduleToRender, setScheduleToRender] = useState(() => convertData(schedule))

    const [isEditTypeOfDay, setIsEditTypeOfDay] = useState(false);
    const [typeOfDayInput, setTypeOfDayInput] = useState("");
    const [nowHappening, setNowHappening] = useState(null);

    const [isAddSchedule, setIsAddSchedule] = useState(false);


    useEffect(() => {
        setTypeOfDayToRender(typeOfDay)
    }, [typeOfDay])

    useEffect(() => {
        setScheduleToRender(convertData(schedule))
    }, [schedule])

    useEffect(() => {

        if (Temporal.PlainDate.from(date).equals(today)) {
            const now = scheduleToRender.findLast(happening => Temporal.PlainTime.compare(Temporal.PlainTime.from({ hour: happening.time.slice(0, 2) }), currentTime))
            setNowHappening(now)
        }

    }, [schedule, scheduleToRender])

    function handleEditTypeOfDay() {
        setIsEditTypeOfDay(true)
    }

    function handleCancelEditTypeOfDay() {
        setIsEditTypeOfDay(false)
        setTypeOfDayInput("");
    }

    async function handleSaveTypeOfDay() {
        try {
            const userToken = await user.getIdToken()
            const response = await fetch(`${BASE_URL}events/${id}/calendar/${date}.json?auth=${userToken}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ typeOfDay: typeOfDayInput })
            })

            if (response.ok) {
                const data = await response.json();
                setTypeOfDayToRender(typeOfDayInput)
                onTypeChange(typeOfDayInput)
                console.log("Patch successful")
                setIsEditTypeOfDay(false)
            } else {
                throw new Error("Could not save the edit")
            }

        } catch (error) {
            console.error(error.message)
        }
    }

    async function handleAddSchedule(time, happening) {
        const scheduleToPost = { time, happening }
        try {
            const userToken = await user.getIdToken()
            const response = await fetch(`${BASE_URL}events/${id}/calendar/${date}/schedule.json?auth=${userToken}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(scheduleToPost)
            })

            if (response.ok) {
                const data = await response.json();
                setScheduleToRender(current => [...current, { id: data, ...scheduleToPost }])
                onAddSchedule();
                console.log("Post successful")
                setIsAddSchedule(false)
            } else {
                throw new Error("Could not save the edit")
            }

        } catch (error) {
            console.error(error.message)
        }
    }

    function handleAddScheduleCancel(e) {
        e.stopPropagation()
        setIsAddSchedule(false)
    }

    return (
        <div className='drawer-container' ref={ref}>
            <button id='closeDrawer' onClick={handleClose}>X</button><br />
            <div className="drawer-header">
                <h3>Daily Details</h3>
                {isEditTypeOfDay ? (
                    <>
                        <label htmlFor="typeOfDay">Type: </label>
                        <input type="text" id="typeOfDay" name="typeOfDay" value={typeOfDayInput.toUpperCase()} onChange={(e) => setTypeOfDayInput(e.target.value.toUpperCase())} />
                        <button id="saveTypeOfDay" onClick={handleSaveTypeOfDay}>Save</button>
                        <button id="cancelTypeOfDay" onClick={handleCancelEditTypeOfDay}>Cancel</button>
                    </>
                ) : (
                    <p>{typeOfDayToRender} <button id="editTypeOfDay" onClick={handleEditTypeOfDay}>Edit type of day</button></p>
                )}
                <p className='date'>{dateToRender}</p>
            </div>
            {scheduleToRender && (
                <div className="schedule-container">
                    {scheduleToRender.sort((a, b) => Temporal.PlainTime.compare(a.time, b.time)).map(happening => (
                        <div key={happening.id} className="happening-container" >
                            {nowHappening && happening.id === nowHappening.id ? (
                                <div className="time-now">{happening.time} - NOW</div>
                            ) : (
                                <div className="time">{happening.time}</div>
                            )}
                            <div className="happening-name">{happening.happening}</div>
                        </div>
                    ))}
                </div>
            )}
            {isAddSchedule && <AddSchedule onCancel={handleAddScheduleCancel} onSubmit={handleAddSchedule} />}
            <button id="addNewScheduleBtn" onClick={() => setIsAddSchedule(true)}>Add New Schedule</button>
        </div>
    )
})

export default Drawer