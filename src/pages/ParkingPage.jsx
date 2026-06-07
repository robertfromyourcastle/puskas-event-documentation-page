import { useEffect, useState } from "react"
import { useAuth } from "../context/AuthProvider";
import { useOutletContext } from "react-router-dom";
import { pdf, Document } from "@react-pdf/renderer";
import { BASE_URL, convertTypesIntoArrayOfObj } from "../utils/globalVariables";

import PassDocumentingForm from "../components/PassDocumentingForm"
import DeliveryPassTemplate from "../components/DeliveryPassTemplate";


function ParkingPage() {
    const { user } = useAuth()
    const { selectedEvent, setSelectedEvent, events, setEvents, handleDataChange } = useOutletContext()
    const [deliveryPassDateRanges, setdeliveryPassDateRanges] = useState([])
    const [isEnabled, setIsEnabled] = useState(true);

    //input states
    const [amount, setAmount] = useState("1");
    const [dateRangeSelected, setDateRangeSelected] = useState("")

    //error states
    const [dateRangeErrorMsg, setDateRangeErrorMsg] = useState("");
    const [generateErrMsg, setGenerateErrMsg] = useState("");

    useEffect(() => {
        if (dateRangeSelected === "") {
            setDateRangeErrorMsg("You need to select a date range")
        }
    }, [dateRangeSelected])

    useEffect(() => {
        async function getDateRanges() {
            try {
                const userToken = await user.getIdToken()
                const response = await fetch(`${BASE_URL}deliveryPasses/${selectedEvent?.id}/dateRanges.json?auth=${userToken}`)

                if (response.ok) {
                    const data = await response.json()
                    if (data) {
                        console.log("Successfully fetched date ranges")
                        setdeliveryPassDateRanges(convertTypesIntoArrayOfObj(data))
                    } else {
                        setdeliveryPassDateRanges([])
                        setDateRangeSelected("")
                    }
                } else {
                    throw new Error("Could not fetch date ranges")
                }

            } catch (error) {
                console.error(error.message)
            }
        }
        getDateRanges()
    }, [selectedEvent])

    async function getLatestNumber() {
        try {
            const userToken = await user.getIdToken();
            const response = await fetch(`${BASE_URL}events/${selectedEvent.id}/parking/latestTemporaryPassNumber.json?auth=${userToken}`);
            if (response.ok) {
                const data = await response.json();
                console.log("Latest pass number fetched: ", data);
                return data;
            } else {
                console.log("Couldn't fetch latest pass number");
            }
        } catch (error) {
            console.error(error.message);
        }
    }


    async function handlePassGen() {

        setIsEnabled(false);

        const latestNumber = await getLatestNumber();

        if (latestNumber >= 0 && typeof latestNumber === "number") {

            const pages = Array.from({ length: Number(amount) }, (item, i) => (
                <DeliveryPassTemplate key={latestNumber + (i + 1)} passNumber={latestNumber + (i + 1)} dateRange={dateRangeSelected} eventName={selectedEvent.eventName} />
            ))

            const numberToUpdateLatestNumber = latestNumber + pages.length

            const blob = await pdf(
                <Document>
                    {pages.map(page => page)}
                </Document>
            ).toBlob()

            const url = URL.createObjectURL(blob)
            const link = document.createElement("a")
            link.href = url
            link.download = `delivery-passes-${numberToUpdateLatestNumber}.pdf`
            link.click()
            URL.revokeObjectURL(url)

            await updateData(numberToUpdateLatestNumber)

            setIsEnabled(true);

        } else {
            setGenerateErrMsg("Something wrong happened, couldn't generate pdf");
            setIsEnabled(true);
        }

    }

    const updateData = async (updatedData) => {
        try {
            const userToken = await user.getIdToken()
            const response = await fetch(`${BASE_URL}events/${selectedEvent.id}/parking.json?auth=${userToken}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ "latestTemporaryPassNumber": updatedData })
            })

            if (response.ok) {
                const data = await response.json()
                handleDataChange()
                console.log("Patch successful")
            } else {
                throw new Error("Could not patch data")
            }
        } catch (error) {
            console.error(error.message)
        }
    }

    return (
        <>
            <PassDocumentingForm getTypesEndpoint={"parkingPassTypes"} postEndpoint={"parking"} />
            <section className="temporary-pass-generation">
                <label htmlFor="amount">Date range: </label>
                <select name="dateRange" id="dateRange" value={dateRangeSelected} onChange={(e) => setDateRangeSelected(e.target.value)}>
                    <option value="">-- Select a date range --</option>
                    {deliveryPassDateRanges ? deliveryPassDateRanges.map((dateRange, i) => (<option key={i} value={dateRange}>{dateRange}</option>)) : ("Loading")}
                </select>
                <label htmlFor="amount">Amount: </label>
                <input
                    type="number"
                    id="amount"
                    placeholder="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
                {dateRangeSelected && amount !== "0" && isEnabled ? (
                    <button type="button" className="generate-pass-btn" onClick={handlePassGen}>Generate PDF</button>
                ) : (
                    <button type="button" className="generate-pass-btn" onClick={handlePassGen} disabled>Generate PDF</button>
                )}
                {generateErrMsg && <div className="error-message">{generateErrMsg}</div>}
            </section>
        </>
    )
}

export default ParkingPage