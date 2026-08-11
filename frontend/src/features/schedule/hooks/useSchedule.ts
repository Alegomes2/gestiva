import { useState } from "react";

import type { Schedule } from "../types/schedule";

import { scheduleService } from "../services/scheduleService";


export function useSchedule() {

  const [schedules, setSchedules] = useState<Schedule[]>(
    () => scheduleService.getAll()
  );


  function addSchedule(
    scheduleData: Omit<Schedule, "id" | "createdAt">
  ) {

    scheduleService.create(scheduleData);

    setSchedules(
      scheduleService.getAll()
    );
  }


  function updateSchedule(
    id: string,
    scheduleData: Omit<Schedule, "id" | "createdAt">
  ) {

    const updatedSchedule =
      scheduleService.update(
        id,
        scheduleData
      );


    if (!updatedSchedule) {
      return null;
    }


    setSchedules(
      scheduleService.getAll()
    );


    return updatedSchedule;
  }


  function removeSchedule(id: string) {

    const removed =
      scheduleService.remove(id);


    if (!removed) {
      return false;
    }


    setSchedules(
      scheduleService.getAll()
    );


    return true;
  }


  return {
    schedules,
    addSchedule,
    updateSchedule,
    removeSchedule,
  };
}