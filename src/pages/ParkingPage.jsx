import PassDocumentingForm from "../components/PassDocumentingForm"

function ParkingPage() {
    return (
        <>
            <PassDocumentingForm getTypesEndpoint={"parkingPassTypes"} postEndpoint={"parking"} />
            {/* pereces - temporary pass pdf generating component */}
        </>
    )
}

export default ParkingPage