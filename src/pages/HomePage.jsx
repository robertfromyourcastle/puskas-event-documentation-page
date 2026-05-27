import { useOutletContext } from 'react-router-dom'

function HomePage() {
    const { selectedEvent } = useOutletContext()
    return (
        <div className='landing-post-container'>
            <h2 className='currently-selected-event'>{selectedEvent?.eventName}</h2>

        </div>
    )
}

export default HomePage