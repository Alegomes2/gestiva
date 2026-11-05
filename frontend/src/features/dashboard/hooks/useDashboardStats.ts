
import { useMemo } from "react";

import { useClients } from "@/features/clients/hooks/useClients";
import { useSchedule } from "@/features/schedule/hooks/useSchedule";

export function useDashboardStats() {
  const { clients } = useClients();
  const { schedules } = useSchedule();

  const stats = useMemo(() => {
    const totalClients = clients.length;
    const totalSchedules = schedules.length;

    const scheduled = schedules.filter(
      (schedule) => schedule.status === "scheduled"
    ).length;

    const confirmed = schedules.filter(
      (schedule) => schedule.status === "confirmed"
    ).length;

    const completed = schedules.filter(
      (schedule) => schedule.status === "completed"
    ).length;

    const cancelled = schedules.filter(
      (schedule) => schedule.status === "cancelled"
    ).length;

    return {
      totalClients,
      totalSchedules,
      scheduled,
      confirmed,
      completed,
      cancelled,
    };
  }, [clients, schedules]);

  return stats;
}
