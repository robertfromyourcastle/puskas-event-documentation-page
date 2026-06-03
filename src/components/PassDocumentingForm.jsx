import { useOutletContext } from "react-router-dom"
import { useAuth } from "../context/AuthProvider"
import { BASE_URL, convertTypesIntoArrayOfObj, toastMessagesForSavedData } from "../utils/globalVariables";
import { useEffect, useState } from "react";
import toast, { Toaster } from 'react-hot-toast'

import Loading from "./Loading";

function PassDocumentingForm({ getTypesEndpoint, postEndpoint }) {
    //context needed
    const { user } = useAuth()
    const { selectedEvent } = useOutletContext()
    const [passTypes, setPassTypes] = useState([])

    //input states
    const [name, setName] = useState("")
    const [amount, setAmount] = useState("")
    const [plusInfo, setPlusInfo] = useState("")
    const [selectedType, setSelectedType] = useState("");

    //error messages
    const [postErrMsg, setPostErrMsg] = useState("");
    const [nameErrMsg, setNameErrMsg] = useState("")
    const [amountErrMsg, setAmountErrMsg] = useState("")
    const [typeErrMsg, setTypeErrMsg] = useState("")
    const [selectEventErrMsg, setSelectEventErrMsg] = useState("")


    useEffect(() => {
        async function responseHandling(response) {
            if (response.ok) {
                const data = await response.json()
                setPassTypes(convertTypesIntoArrayOfObj(data))
                console.log("Pass types fetched")
            } else {
                throw new Error("Could not fetch types")
            }
        }
        async function getTypes() {
            try {
                const userToken = await user.getIdToken()
                if (getTypesEndpoint === "wristbandTypes") {
                    const eventName = encodeURIComponent(selectedEvent.id)
                    const response = await fetch(`${BASE_URL}${getTypesEndpoint}/${eventName}.json?auth=${userToken}`)
                    responseHandling(response)
                } else {
                    const response = await fetch(`${BASE_URL}${getTypesEndpoint}.json?auth=${userToken}`)
                    responseHandling(response)
                }

            } catch (error) {
                console.error(error.message)
            }
        }
        if (selectedEvent?.id) {
            getTypes()
        }
    }, [getTypesEndpoint, user, selectedEvent])


    async function createPassDocPost() {

        try {
            const date = Temporal.Now.plainDateISO()
            const userToken = await user.getIdToken()
            const response = await fetch(`${BASE_URL}events/${selectedEvent.id}/${postEndpoint}.json?auth=${userToken}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, amount: Number(amount), plusInfo, date, selectedType })
            })

            if (response.ok) {
                setName("")
                setAmount("")
                setPlusInfo("")
                setSelectedType("")
                console.log("Post successful")
                toast.success(succesfulRandomToastMsg, {
                    position: "bottom-center",
                    duration: 3000,
                    style: {
                        background: "#2f2f2f",
                        color: "#ffffff",
                        fontFamily: "Livenation",
                        fontStyle: "normal"
                    }
                })
            } else {
                setPostErrMsg("Something went wrong, could not document")
                throw new Error("Could not save the record")
            }
        } catch (error) {
            console.error(error.message)
        }

    }

    function succesfulRandomToastMsg() {
        const randomNum = Math.floor(Math.random() * toastMessagesForSavedData.length)
        const toastFnFirstParamTheMsg = toastMessagesForSavedData[randomNum]
        return toastFnFirstParamTheMsg
    }

    function handleFormSubmit(e) {
        e.preventDefault();

        let isValid = true;

        setNameErrMsg("")
        setAmountErrMsg("")
        setTypeErrMsg("")
        setPostErrMsg("")
        setSelectEventErrMsg("")

        if (selectedEvent === null) {
            setSelectEventErrMsg("Select an event from the event selector!")
            isValid = false
        }

        if (name.trim() === "") {
            setNameErrMsg("Don't forget to give a name")
            isValid = false;
        }

        if (parseInt(amount) === 0 || amount === "") {
            setAmountErrMsg("Don't forget to specify the amount")
            isValid = false;
        }

        if (amount.includes("-") || Number(amount) < 0) {
            setAmountErrMsg("The amount can't be smaller than zero")
            isValid = false
        }

        if (amount.includes(",") || amount.includes(".") || amount.includes("e")) {
            setAmountErrMsg("The amount has to be an integer")
            isValid = false;
        }

        if (selectedType === "") {
            setTypeErrMsg("Don't forget to select a type")
            isValid = false;
        }


        if (isValid && selectedEvent !== null) {
            createPassDocPost()
        }



    }

    return (
        <section className="pass-documenting-container">
            <h2 className="currently-selected-event">{selectedEvent?.eventName}</h2>
            <form onSubmit={handleFormSubmit}>
                <label htmlFor="name">Group, company or person name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                /><br />
                {nameErrMsg && <div className="error-message">{nameErrMsg}</div>}
                <fieldset className="type-fieldset">
                    <legend className="type-legend">Type:</legend>
                    {passTypes ? (
                        passTypes.map((type, i) => (
                            <label key={i} className="radio-input">
                                <input
                                    type="radio"
                                    name="type"
                                    id={type.abbr}
                                    value={type.abbr}
                                    checked={selectedType === type.abbr}
                                    onChange={(e) => setSelectedType(e.target.value)}
                                />
                                {type.name}
                            </label>
                        ))

                    ) : (<Loading />)}
                    {typeErrMsg && <div className="error-message">{typeErrMsg}</div>}
                </fieldset>
                <label htmlFor="amount">Amount:</label>
                <input
                    type="number"
                    id="amount"
                    name="amount"
                    placeholder="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    step="10"
                /><br />
                {amountErrMsg && <div className="error-message">{amountErrMsg}</div>}
                <label htmlFor="plusInfo">Additional information:</label>
                <textarea
                    id="plusInfo"
                    name="plusInfo"
                    value={plusInfo}
                    onChange={(e) => setPlusInfo(e.target.value)}
                /><br />
                {postErrMsg && <div className="error-message">{postErrMsg}</div>}
                {selectEventErrMsg && <div className="error-message">{selectEventErrMsg}</div>}
                <button type="submit" id="pass-document-btn">Record</button>
            </form>
            <Toaster />
        </section>
    )
}

export default PassDocumentingForm
