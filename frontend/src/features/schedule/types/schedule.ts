export type ScheduleStatus =
  | "scheduled"
  | "confirmed"
  | "completed"
  | "cancelled";


export interface Schedule {
  id: string;
  clientId: string;
  service: string;
  date: string;
  time: string;
  status: ScheduleStatus;
  notes?: string;
  createdAt: Date;
}