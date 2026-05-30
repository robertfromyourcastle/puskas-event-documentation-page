import { Document, Image, Page, StyleSheet, Svg, Text, View } from "@react-pdf/renderer"
import carIcon from '../../assets/delivery-pass-template/the-car.png'
import puskasLogo from '../../assets/delivery-pass-template/puskas-logo-red.png'
import speedLimitSign from '../../assets/delivery-pass-template/10kmh-speed-limit-sign.png'

const PAGE_WIDTH = 841.89
const PAGE_HEIGHT = 595.28
const RED_PANEL_WIDTH = PAGE_WIDTH * 0.34

function DeliveryPassTemplate({ passNumber, dateRange, eventName }) {
    return (
        <Page size="A4" orientation="landscape" style={styles.page}>
            <View style={styles.topBar} />
            <View style={styles.leftPanel} />


            <View style={styles.redLineTopLeft} />
            <View style={styles.redLineTopRight} />
            <View style={styles.redLineBottomLeft} />
            <View style={styles.redLineBottomRight} />

            <View style={styles.greenLineTopLeft} />
            <View style={styles.greenLineTopRight} />
            <View style={styles.greenLineBottomLeft} />
            <View style={styles.greenLineBottomRight} />

            <View style={styles.logoMask}>
                <Image src={puskasLogo} style={styles.puskasLogo} />
            </View>

            <View style={styles.carMask}>
                <Image src={carIcon} style={styles.carIcon} />
            </View>

            <View style={styles.titleBlock}>
                <Text style={styles.title}>PUSKÁS ARÉNA BEHAJTÁSI ENGEDÉLY/</Text>
                <Text style={styles.title}>PUSKÁS ARÉNA DELIVERY PASS</Text>
                <Text style={styles.title}>II-es kapu (Dózsa György útról)</Text>
            </View>

            <View style={styles.eventBlock}>
                <Text style={styles.eventText}>{eventName}</Text>
                <Text style={styles.eventText}>{dateRange}</Text>
            </View>

            <Text style={styles.footerText}>
                Csak beszállításhoz. / Only for delivery.
            </Text>

            <View style={styles.speedLimitMask}>
                <Image src={speedLimitSign} style={styles.speedLimit} />
            </View>

            <Text style={styles.passNumber}>{passNumber}</Text>
        </Page>
    )
}

const styles = StyleSheet.create({
    page: {
        position: "relative",
        width: PAGE_WIDTH,
        height: PAGE_HEIGHT,
        fontFamily: "Helvetica",
        backgroundColor: "#ffffff",
    },
    topBar: {
        position: "absolute",
        top: 0,
        left: 0,
        width: PAGE_WIDTH,
        height: 5,
        backgroundColor: "#1a1a1a",
    },
    leftPanel: {
        position: "absolute",
        top: 5,
        left: 0,
        width: RED_PANEL_WIDTH,
        height: PAGE_HEIGHT - 5,
        backgroundColor: "#e21836",
    },
    logoMask: {
        position: "absolute",
        left: RED_PANEL_WIDTH + 45,
        top: 32,
        width: 165,
        height: 42,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
    },
    puskasLogo: {
        position: "absolute",
        width: PAGE_WIDTH * 0.19,
        height: PAGE_HEIGHT * 0.16,
        objectFit: "contain",
    },
    redLineTopLeft: {
        position: "absolute",
        top: 107,
        left: RED_PANEL_WIDTH - 2,
        width: 100,
        height: 2.2,
        backgroundColor: "#e21836",
        transform: "rotate(15deg)",
    },
    redLineTopRight: {
        position: "absolute",
        top: 71,
        left: RED_PANEL_WIDTH + 90,
        width: 474,
        height: 2.2,
        backgroundColor: "#e21836",
        transform: "rotate(-12deg)",
    },
    redLineBottomLeft: {
        position: "absolute",
        top: 127,
        left: RED_PANEL_WIDTH - 1,
        width: 160,
        height: 1.6,
        backgroundColor: "#e21836",
        transform: "rotate(5deg)",
    },
    redLineBottomRight: {
        position: "absolute",
        top: 107,
        left: RED_PANEL_WIDTH + 155,
        width: 510,
        height: 1.6,
        backgroundColor: "#e21836",
        transform: "rotate(-6deg)",
    },
    greenLineTopLeft: {
        position: "absolute",
        left: RED_PANEL_WIDTH + 40,
        bottom: 20,
        width: 382,
        height: 2.4,
        backgroundColor: "#00a878",
        transform: "rotate(-8deg)",
    },
    greenLineTopRight: {
        position: "absolute",
        right: -9,
        bottom: 38,
        width: 148,
        height: 2.4,
        backgroundColor: "#00a878",
        transform: "rotate(6,7deg)",
    },
    greenLineBottomRight: {
        position: "absolute",
        right: -16,
        bottom: 19,
        width: 86,
        height: 4,
        backgroundColor: "#00a878",
        transform: "rotate(12deg)",
    },
    greenLineBottomLeft: {
        position: "absolute",
        right: 66,
        bottom: 8,
        width: 320,
        height: 4,
        backgroundColor: "#00a878",
        transform: "rotate(-7deg)",
    },
    carMask: {
        position: "absolute",
        left: PAGE_WIDTH * 0.065,
        top: PAGE_HEIGHT * 0.35,
        width: PAGE_WIDTH * 0.21,
        height: PAGE_HEIGHT * 0.32,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#e21836",
    },
    carIcon: {
        position: "absolute",
        width: PAGE_WIDTH * 0.49,
        height: PAGE_HEIGHT * 0.56,
        objectFit: "contain",
    },
    titleBlock: {
        position: "absolute",
        left: PAGE_WIDTH * 0.38,
        top: PAGE_HEIGHT * 0.35,
        width: PAGE_WIDTH * 0.54,
    },
    title: {
        fontSize: 18,
        lineHeight: 1.4,
        fontFamily: "Helvetica-Bold",
        color: "#2a2a2a",
    },
    eventBlock: {
        position: "absolute",
        left: PAGE_WIDTH * 0.38,
        top: PAGE_HEIGHT * 0.57,
        width: PAGE_WIDTH * 0.48,
    },
    eventText: {
        fontSize: 24,
        lineHeight: 1.5,
        fontFamily: "Helvetica",
        color: "#2a2a2a",
    },
    footerText: {
        position: "absolute",
        left: PAGE_WIDTH * 0.38,
        top: PAGE_HEIGHT * 0.73,
        fontSize: 16,
        fontFamily: "Helvetica",
        color: "#555555",
    },
    passNumber: {
        position: "absolute",
        right: PAGE_WIDTH * 0.08,
        top: PAGE_HEIGHT * 0.46,
        width: 120,
        fontSize: 48,
        fontFamily: "Helvetica-Bold",
        color: "#2a2a2a",
        textAlign: "right",
    },
    speedLimitMask: {
        position: "absolute",
        right: PAGE_WIDTH * 0.04,
        top: PAGE_HEIGHT * 0.76,
        width: 165,
        height: 42,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
    },
    speedLimit: {
        position: "absolute",
        width: PAGE_WIDTH * 0.12,
        height: PAGE_HEIGHT * 0.36,
        objectFit: "contain",
    }
})

export default DeliveryPassTemplate
