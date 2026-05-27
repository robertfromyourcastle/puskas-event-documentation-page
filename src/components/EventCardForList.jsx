import React, { useState } from 'react'

function EventCardForList({ event, onSelected, isSelected }) {

    function handleClicked() {
        onSelected(event.id)
    }

    return (
        <>
            {isSelected ? (
                <button type='button' className="event-card-selected" onClick={handleClicked} >
                    <h4 className='event-name'>{event.eventName}</h4>
                    <p className='details'>Start date: {event.startDate}</p>
                    <p className='details'>End date: {event.endDate}</p>
                </button>
            ) : (
                <button type='button' className="event-card" onClick={handleClicked}>
                    <h4 className='event-name'>{event.eventName}</h4>
                    <p className='details'>Start: {event.startDate}</p>
                    <p className='details'>End: {event.endDate}</p>
                </button>
            )}
        </>
    )
}

export default EventCardForList