import { useEffect, useState } from "react";
import type { MatchStatistics } from "../types/robot";

type StatsStatus = "loading" | "ready" | "error";

export function useMatchStats() {
  const [stats, setStats] = useState<MatchStatistics | null>(null);
  const [status, setStatus] = useState<StatsStatus>("loading");

  useEffect(() => {
    let isActive = true;

    async function fetchStats() {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/match/stats");

        if (!response.ok) {
          throw new Error(`Stats request failed: ${response.status}`);
        }

        const nextStats = (await response.json()) as MatchStatistics;

        if (isActive) {
          setStats(nextStats);
          setStatus("ready");
        }
      } catch {
        if (isActive) {
          setStatus("error");
        }
      }
    }

    fetchStats();
    const intervalId = window.setInterval(fetchStats, 2000);

    return () => {
      isActive = false;
      window.clearInterval(intervalId);
    };
  }, []);

  return { stats, status };
}
