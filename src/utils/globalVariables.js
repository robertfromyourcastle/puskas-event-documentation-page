export function monthNumToWholeName(num) {
    const months = {
        1: "January",
        2: "February",
        3: "March",
        4: "April",
        5: "May",
        6: "June",
        7: "July",
        8: "August",
        9: "September",
        10: "October",
        11: "November",
        12: "December"
    }
    return months[num];
}

export function monthNumToAbbrName(num) {
    const months = {
        1: "Jan",
        2: "Feb",
        3: "Mar",
        4: "Apr",
        5: "May",
        6: "June",
        7: "July",
        8: "Aug",
        9: "Sept",
        10: "Oct",
        11: "Nov",
        12: "Dec"
    }
    return months[num];
}

export function dayOfWeekNumToText(num) {
    const days = {
        1: "Monday",
        2: "Tuesday",
        3: "Wednesday",
        4: "Thursday",
        5: "Friday",
        6: "Saturday",
        7: "Sunday"
    }
    return days[num];
}

export const daysHeader = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export const BASE_URL = import.meta.env.VITE_FB_DB_URL

export function convertData(data) {
    if (!data) {
        return [];
    }

    return Object.keys(data).map(key => ({
        id: key,
        ...data[key]
    }))
}

export function dateToRenderWithAbbr(date) {
    const temporalObj = Temporal.PlainDate.from(date)
    const dayOfWeek = daysHeader[temporalObj.dayOfWeek - 1]
    const month = monthNumToAbbrName(temporalObj.month)
    const dateToRender = `${dayOfWeek}, ${month} ${temporalObj.day}`
    return dateToRender
}

export function convertTypesIntoArrayOfObj(data) {
    const typesArray = []
    Object.entries(data).forEach((keyValuePairArray => {
        const key = keyValuePairArray[0]
        const value = keyValuePairArray[1]
        typesArray.push(value)
    }))
    return typesArray
}

export const toastMessagesForSavedData = [
    // Crisp & Standard
  "Data secured. Your changes have been successfully recorded.",
  "Success! Data has been saved and documented.",
  "Saved. The information was recorded successfully.",

  // Action-Oriented
  "Logs updated. Your data documentation is complete.",
  "Done! Everything has been perfectly filed away.",
  "Entry locked in. Your records are now up to date.",

  // Enthusiastic & Friendly
  "All set! Your data has been safely documented.",
  "Success! That data is officially on the books.",
  "Nice work! Your information is safely tucked into the archives."
]
