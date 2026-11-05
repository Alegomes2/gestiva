import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import type { Schedule } from "../types/schedule";
import type { ScheduleFormData } from "../schemas/scheduleSchema";

import { ScheduleForm } from "./ScheduleForm";

interface ScheduleDialogProps {
  clients: {
    id: string;
    name: string;
  }[];

  open: boolean;

  onOpenChange: (open: boolean) => void;

  onSubmit: (data: ScheduleFormData) => void;

  schedule?: Schedule;
}

export function ScheduleDialog({
  clients,
  open,
  onOpenChange,
  onSubmit,
  schedule,
}: ScheduleDialogProps) {
  const isEditing = Boolean(schedule);

  const defaultValues = schedule
    ? {
      clientId: schedule.clientId,
      service: schedule.service,
      date: schedule.date,
      time: schedule.time,
      status: schedule.status,
      notes: schedule.notes ?? "",
    }
    : undefined;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      {!isEditing && (
        <DialogTrigger asChild>
          <Button>
            + Novo Agendamento
          </Button>
        </DialogTrigger>
      )}

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing
              ? "Editar Agendamento"
              : "Novo Agendamento"}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? "Altere os dados do agendamento."
              : "Cadastre um novo agendamento no sistema."}
          </DialogDescription>
        </DialogHeader>

        <ScheduleForm
          clients={clients}
          onSubmit={onSubmit}
          onCancel={() => onOpenChange(false)}
          defaultValues={defaultValues}
          scheduleId={schedule?.id}
        />
      </DialogContent>
    </Dialog>
  );
}