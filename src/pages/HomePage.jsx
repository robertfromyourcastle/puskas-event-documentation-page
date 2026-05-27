import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';

import CountingNumber from '../components/CountingNumber';
import liveNationBlackLogo from '../../assets/logo/LN_Logo_Primary_Black.png';

function HomePage() {
    const { selectedEvent } = useOutletContext();

    const [sumOfCateringTicketAmount, setSumOfCateringTicketAmount] = useState(0);
    const [sumOfParkingTicketAmount, setSumOfParkingTicketAmount] = useState(0);
    const [sumOfWristbandsAmount, setSumOfWristbandsAmount] = useState(0);

    useEffect(() => {
        if (selectedEvent) {
            let cateringSum = 0;
            let parkingSum = 0;
            let wristbandSum = 0;

            const cateringArray = Object.values(selectedEvent.catering || {});
            for (const record of cateringArray) {
                if (record.amount) cateringSum += record.amount;
            }

            const parkingArray = Object.values(selectedEvent.parking || {});
            for (const record of parkingArray) {
                if (record.amount) parkingSum += record.amount;
            }

            const wristbandsArray = Object.values(selectedEvent.wristbands || {});
            for (const record of wristbandsArray) {
                if (record.amount) wristbandSum += record.amount;
            }

            setSumOfCateringTicketAmount(cateringSum);
            setSumOfParkingTicketAmount(parkingSum);
            setSumOfWristbandsAmount(wristbandSum);
        }
    }, [selectedEvent]);

    return (
        <div className='landing-post-container'>
            <img src={liveNationBlackLogo} alt="" className='landing-post-logo' />
            {selectedEvent && (
                <>
                    <h2 className='selected-event'>{selectedEvent?.eventName}</h2>
                    <h3 className='tickets'>Tickets:</h3>
                    <ul>
                        <li>
                            Catering: <CountingNumber value={sumOfCateringTicketAmount} />
                        </li>
                        <li>
                            Parking: <CountingNumber value={sumOfParkingTicketAmount} />
                        </li>
                        <li>
                            Wristbands: <CountingNumber value={sumOfWristbandsAmount} />
                        </li>
                    </ul>
                </>
            )}
        </div>
    );
}

export default HomePage;
