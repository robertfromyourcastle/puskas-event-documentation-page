import { useState, useEffect } from "react"
import { useOutletContext } from "react-router-dom"
import { monthNumToWholeName } from "../utils/globalVariables"
import { daysHeader } from "../utils/globalVariables"


function Calendar({ events, onEventClicked }) {
    const currentYearAndMonth = Temporal.Now.plainDateISO("Europe/Budapest").toPlainYearMonth()

    const [fetchedEvents, setFetchedEvents] = useState(events)
    const [selectedYearAndMonth, setSelectedYearAndMonth] = useState(currentYearAndMonth)

    const [renderedYear, setRenderedYear] = useState(currentYearAndMonth.year)
    const [renderedMonth, setRenderedMonth] = useState(monthNumToWholeName(currentYearAndMonth.month))
    const [dayCellsToRender, setDayCellsToRender] = useState([]);


    // not needed anymore
    const { selectedEvent, setSelectedEvent } = useOutletContext()
    const renderClickedEventDefault = selectedEvent ? selectedEvent.eventName : ""
    const [renderClickedEvent, setRenderClickedEvent] = useState(renderClickedEventDefault)

    useEffect(() => {
        setRenderClickedEvent(renderClickedEventDefault);
    }, [selectedYearAndMonth])

    useEffect(() => {
        setFetchedEvents(events)
    }, [events])

    useEffect(() => {
        const firstDayOfSelectedMonth = Temporal.PlainDate.from(selectedYearAndMonth.toString() + "-01").dayOfWeek
        const firstMondayOfCurrentDisplay = Temporal.PlainDate.from(selectedYearAndMonth.toString() + "-01").subtract({ days: firstDayOfSelectedMonth - 1 })
        const today = Temporal.Now.plainDateISO("Europe/Budapest")
        const dayCells = [];
        for (let cell = 0; cell < 42; cell++) {
            const dateOfDay = firstMondayOfCurrentDisplay.add({ days: cell })

            const dayCellContent = {
                date: dateOfDay.toString(),
                dayNumber: dateOfDay.day,
                isCurrentMonth: dateOfDay.month === selectedYearAndMonth.month,
            }

            if (Temporal.PlainDate.from(dateOfDay).equals(today)) {
                dayCellContent.isToday = true;
            }

            const eventsArray = [];
            for (const event of events) {
                const eventDay = event.calendar[dateOfDay.toString()]


                if (eventDay !== undefined) {
                    const dayContents = {
                        id: event.id,
                        ...eventDay
                    }

                    eventsArray.push(dayContents)
                }
            }

            if (eventsArray.length > 0) {
                dayCellContent.events = eventsArray
            }

            dayCells.push(dayCellContent)
        }

        setDayCellsToRender(dayCells)
    }, [selectedYearAndMonth, events])

    function handlePrev() {
        if (selectedYearAndMonth.month === 1) {
            setRenderedYear(selectedYearAndMonth.subtract({ years: 1 }).year)
        }

        setSelectedYearAndMonth(selectedYearAndMonth.subtract({ months: 1 }));
        setRenderedMonth(monthNumToWholeName(selectedYearAndMonth.subtract({ months: 1 }).month))
    }

    function handleNext() {
        if (selectedYearAndMonth.month === 12) {
            setRenderedYear(selectedYearAndMonth.add({ years: 1 }).year)
        }
        setSelectedYearAndMonth(selectedYearAndMonth.add({ months: 1 }));
        setRenderedMonth(monthNumToWholeName(selectedYearAndMonth.add({ months: 1 }).month))
    }

    function handleCurrent() {
        setSelectedYearAndMonth(currentYearAndMonth)
        setRenderedYear(currentYearAndMonth.year)
        setRenderedMonth(monthNumToWholeName(currentYearAndMonth.month))
    }

    function handleEventDayDrawerOpen(e, day, eventObj) {
        e.stopPropagation()
        onEventClicked(day, eventObj)
        setRenderClickedEvent(eventObj.eventName)
    }

    return (
        <section className="calendar-box">
            <div className="calendar-header">
                <h3 className="headline">{renderedMonth} {renderedYear}</h3>
                <div className="month-selector">
                    <button onClick={handlePrev}>‹</button>
                    <button onClick={handleCurrent}>Current</button>
                    <button onClick={handleNext}>›</button>
                </div>
            </div>
            <div className="calendar-grid">
                {daysHeader.map((day, i) => <div key={i} className="day-header">{day}</div>)}
                {dayCellsToRender.map((day, idx) => (
                    <div key={idx} className={`day-cell ${day.isCurrentMonth ? "" : "day-cell--muted"} ${day.isToday ? "--today" : ""}`}>
                        <div className="day-number">{day.dayNumber}</div>
                        {day.events !== undefined && day.events.map((eventObj) =>
                            <button
                                key={eventObj.id}
                                className="type-of-day"
                                onClick={(e) => handleEventDayDrawerOpen(e, day.date, eventObj)}>
                                {eventObj.typeOfDay}
                                <span
                                    key={eventObj.eventName}
                                    className="event-name">
                                    {eventObj.eventName}
                                </span>
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </section >
    )
}

export default Calendar
