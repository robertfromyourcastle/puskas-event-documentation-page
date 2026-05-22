import { useState, useEffect } from "react"
import { monthNumToText } from "../utils/globalVariables"


function Calendar({ events }) {
    const currentYearAndMonth = Temporal.Now.plainDateISO("Europe/Budapest").toPlainYearMonth()
    const [selectedYearAndMonth, setSelectedYearAndMonth] = useState(currentYearAndMonth)
    const [renderedYear, setRenderedYear] = useState(currentYearAndMonth.year)
    const [renderedMonth, setRenderedMonth] = useState(monthNumToText(currentYearAndMonth.month))
    const [daysToRenderGrid, setDaysToRenderGrid] = useState([]);

    function handlePrev() {
        if (selectedYearAndMonth.month === 1) {
            setRenderedYear(selectedYearAndMonth.subtract({ years: 1 }).year)
        }

        setSelectedYearAndMonth(selectedYearAndMonth.subtract({ months: 1 }));
        setRenderedMonth(monthNumToText(selectedYearAndMonth.subtract({ months: 1 }).month))
    }

    function handleNext() {
        if (selectedYearAndMonth.month === 12) {
            setRenderedYear(selectedYearAndMonth.add({ years: 1 }).year)
        }
        setSelectedYearAndMonth(selectedYearAndMonth.add({ months: 1 }));
        setRenderedMonth(monthNumToText(selectedYearAndMonth.add({ months: 1 }).month))
    }

    function handleCurrent() {
        setSelectedYearAndMonth(currentYearAndMonth)
        setRenderedYear(currentYearAndMonth.year)
        setRenderedMonth(monthNumToText(currentYearAndMonth.month))
    }

    const daysHeader = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

    useEffect(() => {
        const daysInSelectedMonth = selectedYearAndMonth.daysInMonth
        const firstDayOfSelectedMonth = Temporal.PlainDate.from(selectedYearAndMonth.toString() + "-01").dayOfWeek
        const daysGrid = [];
        let counterForPrevMonth = selectedYearAndMonth.subtract({ months: 1 }).daysInMonth
        let counterForCurrentMonth = 1;
        let counterForNexMonth = 1;
        for (let row = 1; row <= 6; row++) {
            const rowOfDays = []
            for (let col = 1; col <= 7; col++) {
                if (counterForCurrentMonth === 1) {
                    if (col == firstDayOfSelectedMonth) {
                        rowOfDays.push({ dayNumber: 1, isCurrentMonth: true })
                        counterForCurrentMonth++
                    } else if (col < firstDayOfSelectedMonth) {
                        rowOfDays.push({ dayNumber: counterForPrevMonth - (firstDayOfSelectedMonth - 2), isCurrentMonth: false })
                        counterForPrevMonth++
                    }
                } else if (counterForCurrentMonth <= daysInSelectedMonth) {
                    rowOfDays.push({ dayNumber: counterForCurrentMonth, isCurrentMonth: true });
                    counterForCurrentMonth++
                } else {
                    rowOfDays.push({ dayNumber: counterForNexMonth, isCurrentMonth: false })
                    counterForNexMonth++
                }
            }
            daysGrid.push(rowOfDays)
        }

        setDaysToRenderGrid(daysGrid)
    }, [selectedYearAndMonth])

    return (
        <section className="calendar-box">
            <div className="calendar-header">
                <h3 className="headline">{renderedMonth} {renderedYear}</h3>
                <p>Event name placeholder</p>
                <div className="month-selector">
                    <button onClick={handlePrev}>‹</button>
                    <button onClick={handleCurrent}>Current</button>
                    <button onClick={handleNext}>›</button>
                </div>
            </div>
            <div className="calendar-grid">
                {daysHeader.map((day, i) => <div key={i} className="day-header">{day}</div>)}
                {daysToRenderGrid.flat().map((day, idx) => (
                    <div key={idx} className={`day-cell ${day.isCurrentMonth ? "" : "day-cell--muted"}`}>
                        <div className="day-number">{day.dayNumber}</div>
                        <div className="type-of-day-and-event-name">{ }</div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Calendar
