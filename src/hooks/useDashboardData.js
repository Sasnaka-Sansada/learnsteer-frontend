import { useState, useEffect } from "react";
import { api } from "../services/api";

export default function useDashboardData() {
  const [data, setData] = useState(() => {
    const dash = localStorage.getItem("dashboard");
    return dash ? JSON.parse(dash) : null;
  });
  const [loading, setLoading] = useState(() => data === null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (data !== null) return;

    let ignore = false;

    api
      .getDashboard()
      .then((result) => {
        if (!ignore) {
          setData(result);
          localStorage.setItem("dashboard", JSON.stringify(result));
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [data]);

  return { data, loading, error };
}
