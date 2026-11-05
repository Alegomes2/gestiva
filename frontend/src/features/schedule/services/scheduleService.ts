

import type { Schedule } from "../types/schedule";

const STORAGE_KEY = "flowai_schedules";

type Listener = () => void;

const listeners = new Set<Listener>();

function loadSchedules(): Schedule[] {
  try {
    const storedSchedules = localStorage.getItem(STORAGE_KEY);

    if (!storedSchedules) {
      return [];
    }

    const parsedSchedules = JSON.parse(storedSchedules) as Schedule[];

    return parsedSchedules.map((schedule) => ({
      ...schedule,
      createdAt: new Date(schedule.createdAt),
    }));
  } catch (error) {
    console.error("Erro ao carregar agendamentos:", error);
    return [];
  }
}

let schedules: Schedule[] = loadSchedules();

function saveSchedules(): void {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(schedules)
  );
}

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

export const scheduleService = {
  subscribe(listener: Listener): () => void {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },

  getAll(): Schedule[] {
    return schedules;
  },

  
hasTimeConflict(
  date: string,
  time: string,
  excludeScheduleId?: string
): boolean {
  return schedules.some((schedule) => {
    const sameDate = schedule.date === date;
    const sameTime = schedule.time === time;

    const isActive =
      schedule.status === "scheduled" ||
      schedule.status === "confirmed";

    const isDifferentSchedule =
      schedule.id !== excludeScheduleId;

    return (
      sameDate &&
      sameTime &&
      isActive &&
      isDifferentSchedule
    );
  });
},


  create(
    scheduleData: Omit<Schedule, "id" | "createdAt">
  ): Schedule {
    const newSchedule: Schedule = {
      id: crypto.randomUUID(),
      ...scheduleData,
      createdAt: new Date(),
    };

    schedules = [...schedules, newSchedule];

    saveSchedules();
    notifyListeners();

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

    const updatedSchedule: Schedule = {
      ...schedules[scheduleIndex],
      ...scheduleData,
    };

    schedules = schedules.map((schedule) =>
      schedule.id === id ? updatedSchedule : schedule
    );

    saveSchedules();
    notifyListeners();

    return updatedSchedule;
  },

  remove(id: string): boolean {
    const scheduleExists = schedules.some(
      (schedule) => schedule.id === id
    );

    if (!scheduleExists) {
      return false;
    }

    schedules = schedules.filter(
      (schedule) => schedule.id !== id
    );

    saveSchedules();
    notifyListeners();

    return true;
  },
};

