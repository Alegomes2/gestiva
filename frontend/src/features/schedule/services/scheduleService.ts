import type { Schedule } from "../types/schedule";

let schedules: Schedule[] = [];


export const scheduleService = {

  getAll(): Schedule[] {
    return [...schedules];
  },


  create(
    scheduleData: Omit<Schedule, "id" | "createdAt">
  ): Schedule {

    const newSchedule: Schedule = {
      id: crypto.randomUUID(),
      ...scheduleData,
      createdAt: new Date(),
    };


    schedules.push(newSchedule);


    return newSchedule;
  },


  update(
    id: string,
    scheduleData: Omit<Schedule, "id" | "createdAt">
  ): Schedule | null {

    const scheduleIndex = schedules.findIndex(
      (schedule) => schedule.id === id
    );


    if (scheduleIndex === -1) {
      return null;
    }


    const updatedSchedule = {
      ...schedules[scheduleIndex],
      ...scheduleData,
    };


    schedules[scheduleIndex] = updatedSchedule;


    return updatedSchedule;
  },


  remove(id: string): boolean {

    const scheduleIndex = schedules.findIndex(
      (schedule) => schedule.id === id
    );


    if (scheduleIndex === -1) {
      return false;
    }


    schedules.splice(scheduleIndex, 1);


    return true;
  },

};