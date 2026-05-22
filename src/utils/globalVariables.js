export function monthNumToText(num) {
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