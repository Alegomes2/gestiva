
import { useSyncExternalStore } from "react";

import { scheduleService } from "../services/scheduleService";
import type { Schedule } from "../types/schedule";

export function useSchedule() {
  const schedules = useSyncExternalStore(
    scheduleService.subscribe,
    scheduleService.getAll
  );

  function addSchedule(
    scheduleData: Omit<Schedule, "id" | "createdAt">
  ) {
    return scheduleService.create(scheduleData);
  }

  function updateSchedule(
    id: string,
    scheduleData: Omit<Schedule, "id" | "createdAt">
  ) {
    return scheduleService.update(id, scheduleData);
  }

  function removeSchedule(id: string) {
    return scheduleService.remove(id);
  }

  return {
    schedules,
    addSchedule,
    updateSchedule,
    removeSchedule,
  };
}
