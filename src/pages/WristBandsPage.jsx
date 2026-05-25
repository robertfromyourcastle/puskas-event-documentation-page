import PassDocumentingForm from "../components/PassDocumentingForm"

function Wristbands() {
    return (
        <>
            <PassDocumentingForm getTypesEndpoint={"wristbandTypes"} postEndpoint={"wristbands"} />
        </>
    )
}

export default Wristbands