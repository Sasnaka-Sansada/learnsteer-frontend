import { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchDashboard,
    selectDashboardData,
    selectDashboardStatus,
    selectDashboardError,
} from "../store/dashboardSlice";

export default function useDashboardData() {
    const dispatch = useDispatch();
    const data = useSelector(selectDashboardData);
    const status = useSelector(selectDashboardStatus);
    const error = useSelector(selectDashboardError);

    useEffect(() => {
        dispatch(fetchDashboard());
    }, [dispatch]);

    const refetch = useCallback(() => {
        return dispatch(fetchDashboard({ force: true }));
    }, [dispatch]);

    return {
        data,
        loading: status === "loading" && !data,
        error,
        refetch,
    };
}
