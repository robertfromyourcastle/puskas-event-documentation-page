import { PDFViewer } from "@react-pdf/renderer"
import DeliveryPassTemplate from "../components/DeliveryPassTemplate"

export function TestPass() {
    return (
        <PDFViewer width="100%" height="800px">
            <DeliveryPassTemplate
                passNumber={1}
                dateRange="2026.06.06.- 11. 14:00-ig"
                eventName="Metallica"
            />
        </PDFViewer>
    )
}