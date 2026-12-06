import { useState, useEffect } from "react";
import { api } from "../services/api";
export default function useDashboardData() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        api.getDashboard()
            .then((result) => setData(result))
            .catch((error) => setError(error.message))
            .finally(()=> setLoading(false));
    },[])
    return { data,loading,error};

}