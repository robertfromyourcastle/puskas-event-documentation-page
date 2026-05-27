import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import EventCardForList from './EventCardForList'

function SearchForDeleteEvent({ onDelete, onBack }) {
    const { events, setEvents } = useOutletContext()
    const [filteredList, setFilteredList] = useState(events)
    const [search, setSearch] = useState("")
    const [selectedForDelete, setSelectedForDelete] = useState(null)

    useEffect(() => {
        if (search) {
            setFilteredList(events.filter(event => event.eventName.toLowerCase().includes(search.toLowerCase())))
        } else {
            setFilteredList(events)
        }
    }, [search])

    function handleSelected(id) {
        setSelectedForDelete(id)
    }

    function handleDeleteButtonClick() {
        onDelete(selectedForDelete)
        onBack()
    }

    return (
        <div className='delete-event-container'>
            <label htmlFor="search">Search: </label>
            <input type="text" name='search' id="search" value={search} onChange={(e) => setSearch(e.target.value)} />
            <div className='scrollable-event-list-max-height-200px'>
                {filteredList ? (
                    filteredList.map(event => (
                        <EventCardForList key={event.id} event={event} onSelected={handleSelected} isSelected={event.id === selectedForDelete} />
                    ))
                ) : ("Loading...")}
            </div>
            <button type='button' className='delete-event-confirm-btn' onClick={handleDeleteButtonClick}>Delete</button>
            <button type='button' className='cancel-delete-event-btn' onClick={onBack}>Back</button>
        </div>
    )
}

export default SearchForDeleteEvent