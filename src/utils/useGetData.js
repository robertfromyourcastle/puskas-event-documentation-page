import { useState, useEffect } from "react"
import { convertData } from "./globalVariables";
import { useAuth } from "../context/AuthProvider";

export default function useGetData(endpoint, filter, refreshKey) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const {user} = useAuth();

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const token = await user.getIdToken();
                const query = filter ? `${filter}&auth=${token}` : `auth=${token}`;

                const url = `${import.meta.env.VITE_FB_DB_URL}${endpoint}.json?${query}`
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
    }, [endpoint, filter, refreshKey, user])

    return [data, setData, loading];

}
