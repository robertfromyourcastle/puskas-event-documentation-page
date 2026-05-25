import { useOutletContext } from "react-router-dom"
import { useAuth } from "../context/AuthProvider"
import { BASE_URL, convertTypesIntoArrayOfObj } from "../utils/globalVariables";
import { useEffect, useState } from "react";
import useGetData from "../utils/useGetData";

import Loading from "./Loading";

function PassDocumentingForm({ getTypesEndpoint, postEndpoint }) {
    //context needed
    const { user } = useAuth()
    const { selectedEvent, setSelectedEvent } = useOutletContext()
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


    useEffect(() => {
        async function getTypes() {
            try {
                const userToken = await user.getIdToken()
                const response = await fetch(`${BASE_URL}${getTypesEndpoint}.json?auth=${userToken}`)

                if (response.ok) {
                    const data = await response.json()
                    setPassTypes(convertTypesIntoArrayOfObj(data))
                } else {
                    throw new Error("Could not fetch types")
                }

            } catch (error) {
                console.error(error.message)
            }
        }
        getTypes()
    }, [])


    async function createPassDocPost() {

        try {
            const date = Temporal.Now.plainDateISO()
            const userToken = await user.getIdToken()
            const response = await fetch(`${BASE_URL}events/${selectedEvent.id}/${postEndpoint}.json?auth=${userToken}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, amount, plusInfo, date, selectedType })
            })

            if (response.ok) {
                setName("")
                setAmount("")
                setPlusInfo("")
                setSelectedType("")
                console.log("Post successful")
            } else {
                setPostErrMsg("Something went wrong, could not document")
                throw new Error("Could not save the record")
            }
        } catch (error) {
            console.error(error.message)
        }

    }

    function handleFormSubmit(e) {
        e.preventDefault();
        setNameErrMsg("")
        setAmountErrMsg("")
        setTypeErrMsg("")
        setPostErrMsg("")

        if (name.trim() === "") {
            setNameErrMsg("Don't forget to give a name")
        }

        if (parseInt(amount) === 0 || amount === "") {
            setAmountErrMsg("Don't forget to specify the amount")
        }

        if (amount.includes(",") || amount.includes(".") || amount.includes("e")) {
            setAmountErrMsg("The amount has to be an integer")
        }

        if (selectedType === "") {
            setTypeErrMsg("Don't forget to select a type")
        }


        if (name.trim() && parseInt(amount) > 0 && !amount.includes(",") && !amount.includes(".") && !amount.includes("e") && amount !== "" && selectedType) {
            createPassDocPost()
        }



    }

    return (
        <section className="pass-documenting-container">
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
                <fieldset>
                    <legend>Type:</legend>
                    {passTypes ? (
                        passTypes.map((type, i) => (
                            <div key={i} className="radio-input">
                                <input
                                    type="radio"
                                    name="type"
                                    id={type.abbr}
                                    value={type.abbr}
                                    checked={selectedType === type.abbr}
                                    onChange={(e) => setSelectedType(e.target.value)}
                                />
                                <label htmlFor={type.abbr}>{type.name}</label>
                            </div>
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
                <button type="submit" id="pass-document-btn">Record</button>
            </form>
        </section>
    )
}

export default PassDocumentingForm