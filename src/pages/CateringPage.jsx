import PassDocumentingForm from "../components/PassDocumentingForm"

function CateringPage() {
    return (
        <>
            <PassDocumentingForm getTypesEndpoint={"cateringPassTypes"} postEndpoint={"catering"} />
        </>
    )
}

export default CateringPage