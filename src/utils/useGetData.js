import { useState, useEffect } from "react"
import { convertData } from "./fetch";

export default function useGetData(endpoint, filter) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const url = filter ? `${import.meta.env.VITE_DATABASE_URL}${endpoint}.json?${filter}` :
                    `${import.meta.env.VITE_DATABASE_URL}${endpoint}.json`
                const response = await fetch(url)
                if (!response.ok) {
                    throw new Error('Network response was not ok')
                } else {
                    const data = await response.json()
                    setData(convertData(data))
                }
            } catch (error) {
                console.error(error.message)
            } finally {
                setLoading(false);
            }
        }

        fetchAll()
    }, [endpoint, filter])

    return [data, setData, loading];

}
