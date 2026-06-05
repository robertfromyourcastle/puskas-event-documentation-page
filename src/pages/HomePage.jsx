import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import { convertTypesIntoArrayOfObj } from '../utils/globalVariables';
import { BASE_URL } from '../utils/globalVariables';

import CountingNumber from '../components/CountingNumber';
import liveNationBlackLogo from '../../assets/logo/LN_Logo_Primary_Black.png';



function HomePage() {
    const { user } = useAuth()
    const { selectedEvent } = useOutletContext();

    const [passTypes, setPassTypes] = useState({
        parking: [],
        catering: [],
        wristbands: []
    })


    const [parkingSumPerTypes, setParkingSumPerTypes] = useState({});
    const [wristbandSumPerTypes, setWristbandSumPerTypes] = useState({});
    const [cateringSumPerTypes, setCateringSumPerTypes] = useState({});

    const [sumOfCateringTicketAmount, setSumOfCateringTicketAmount] = useState(0);
    const [sumOfParkingTicketAmount, setSumOfParkingTicketAmount] = useState(0);
    const [sumOfWristbandsAmount, setSumOfWristbandsAmount] = useState(0);

    const todaysDate = Temporal.Now.plainDateISO("Europe/Budapest");

    const initializeTypeSums = (typesArray) => {
        return typesArray?.reduce((acc, type) => {
            if (type?.abbr) {
                acc[type.abbr] = 0;
            }
            return acc;
        }, {});
    };

    useEffect(() => {
        async function getTypes() {
            try {
                const userToken = await user.getIdToken()
                // const eventName = encodeURIComponent(selectedEvent.eventName)

                const [parkingRes, cateringRes, wristbandRes] = await Promise.all([
                    fetch(`${BASE_URL}parkingPassTypes/${selectedEvent?.id}.json?auth=${userToken}`),
                    fetch(`${BASE_URL}cateringPassTypes/${selectedEvent?.id}.json?auth=${userToken}`),
                    fetch(`${BASE_URL}wristbandTypes/${selectedEvent?.id}.json?auth=${userToken}`)
                ])

                if (parkingRes.ok && cateringRes.ok && wristbandRes.ok) {
                    const [parkingData, cateringData, wristbandData] = await Promise.all([
                        parkingRes.json(),
                        cateringRes.json(),
                        wristbandRes.json()
                    ])
                    setPassTypes({
                        parking: convertTypesIntoArrayOfObj(parkingData),
                        catering: convertTypesIntoArrayOfObj(cateringData),
                        wristbands: convertTypesIntoArrayOfObj(wristbandData)
                    })
                    console.log("Successfully fetched pass types")
                } else {
                    throw new Error("Could not fetch pass types")
                }

            } catch (error) {
                console.error(error.message)
            }
        }
        if (user && selectedEvent?.id) {
            getTypes()
        }
    }, [user, selectedEvent])

    useEffect(() => {
        setParkingSumPerTypes(initializeTypeSums(passTypes.parking));
    }, [passTypes.parking]);

    useEffect(() => {
        setWristbandSumPerTypes(initializeTypeSums(passTypes.wristbands));
    }, [passTypes.wristbands]);

    useEffect(() => {
        setCateringSumPerTypes(initializeTypeSums(passTypes.catering));
    }, [passTypes.catering]);

    useEffect(() => {
        if (selectedEvent) {
            let cateringTotal = 0;
            let parkingTotal = 0;
            let wristbandTotal = 0;

            const parkingSums = initializeTypeSums(passTypes.parking);
            const wristbandSums = initializeTypeSums(passTypes.wristbands);
            const cateringSums = initializeTypeSums(passTypes.catering)

            console.log(todaysDate.toString())

            const cateringArray = Object.values(selectedEvent.catering || {});
            for (const record of cateringArray) {
                const recordDateObj = Temporal.PlainDate.from(record.date);
                if (Temporal.PlainDate.compare(todaysDate, recordDateObj) === 0) {
                    if (record.amount) {
                        cateringTotal += record.amount;
                        if (record.selectedType && cateringSums.hasOwnProperty(record.selectedType)) {
                            cateringSums[record.selectedType] += record.amount;
                        }
                    }
                }
            }

            const parkingArray = Object.values(selectedEvent.parking || {});
            for (const record of parkingArray) {
                if (record.amount) {
                    parkingTotal += record.amount;
                    if (record.selectedType && parkingSums.hasOwnProperty(record.selectedType)) {
                        parkingSums[record.selectedType] += record.amount;
                    }
                }
            }

            const wristbandsArray = Object.values(selectedEvent.wristbands || {});
            for (const record of wristbandsArray) {
                if (record.amount) {
                    wristbandTotal += record.amount;
                    if (record.selectedType && wristbandSums.hasOwnProperty(record.selectedType)) {
                        wristbandSums[record.selectedType] += record.amount;
                    }
                }
            }

            setCateringSumPerTypes(cateringSums)
            setParkingSumPerTypes(parkingSums);
            setWristbandSumPerTypes(wristbandSums);

            setSumOfCateringTicketAmount(cateringTotal);
            setSumOfParkingTicketAmount(parkingTotal);
            setSumOfWristbandsAmount(wristbandTotal);
        }
    }, [selectedEvent, passTypes]);

    return (
        <div className='landing-post-container'>
            <img src={liveNationBlackLogo} alt="" className='landing-post-logo' />
            {selectedEvent && user && (
                <>
                    <h2 className='selected-event'>{selectedEvent?.eventName}</h2>
                    <h3 className='tickets'>Tickets:</h3>
                    <ul className='tickets-ul'>
                        <li className='catering'>
                            Catering <br />{todaysDate.toString()}:
                            <ul>
                                {passTypes.catering.map((type, i) => (<li key={i} className='types'><span className='type-label'>{type.abbr}:</span><span className='type-count'><CountingNumber value={cateringSumPerTypes[type.abbr]} /></span>{type.cap != null && <span className='type-cap'> / {type.cap}</span>}</li>))}
                                <li className='total'><span className='type-label'>Total:</span><span className='type-count'><CountingNumber value={sumOfCateringTicketAmount} /></span></li>
                            </ul>
                        </li>
                        <li className='parking'>
                            Parking:
                            <ul>
                                {passTypes.parking.map((type, i) => (<li key={i} className='types'><span className='type-label'>{type.abbr}:</span><span className='type-count'><CountingNumber value={parkingSumPerTypes[type.abbr]} /></span>{type.cap != null && <span className='type-cap'> / {type.cap}</span>}</li>))}
                                <li className='total'><span className='type-label'>Total:</span><span className='type-count'><CountingNumber value={sumOfParkingTicketAmount} /></span></li>
                            </ul>
                        </li>
                        <li className='wristbands'>
                            Wristbands:
                            <ul>
                                {passTypes.wristbands.map((type, i) => (<li key={i} className='types'><span className='type-label'>{type.abbr}:</span><span className='type-count'><CountingNumber value={wristbandSumPerTypes[type.abbr]} /></span>{type.cap != null && <span className='type-cap'> / {type.cap}</span>}</li>))}
                                <li className='total'><span className='type-label'>Total:</span><span className='type-count'><CountingNumber value={sumOfWristbandsAmount} /></span></li>
                            </ul>
                        </li>
                    </ul>
                </>
            )}
        </div>
    );
}

export default HomePage;
