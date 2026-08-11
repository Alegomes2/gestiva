import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  scheduleSchema,
  type ScheduleFormData,
} from "../schemas/scheduleSchema";

interface ScheduleFormProps {
  clients: {
    id: string;
    name: string;
  }[];

  onSubmit: (data: ScheduleFormData) => void;

  onCancel: () => void;

  defaultValues?: Partial<ScheduleFormData>;
}

export function ScheduleForm({
  clients,
  onSubmit,
  onCancel,
  defaultValues,
}: ScheduleFormProps) {

  const {
  register,
  handleSubmit,
  reset,
  formState: {
    errors,
  },
} = useForm<ScheduleFormData>({
  resolver: zodResolver(scheduleSchema),

  defaultValues: {
    status: "scheduled",
    notes: "",
    ...defaultValues,
  },
});

useEffect(() => {
  reset({
    status: "scheduled",
    notes: "",
    ...defaultValues,
  });
}, [defaultValues, reset]);


  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >

      {/* Cliente */}

      <div className="space-y-2">

        <Label htmlFor="clientId">
          Cliente
        </Label>

        <select
          id="clientId"
          {...register("clientId")}
          className="w-full rounded-md border bg-background px-3 py-2 text-sm"
        >

          <option value="">
            Selecione um cliente
          </option>

          {clients.map((client) => (
            <option
              key={client.id}
              value={client.id}
            >
              {client.name}
            </option>
          ))}

        </select>

        {errors.clientId && (
          <p className="text-sm text-destructive">
            {errors.clientId.message}
          </p>
        )}

      </div>


      {/* Serviço */}

      <div className="space-y-2">

        <Label htmlFor="service">
          Serviço
        </Label>

        <Input
          id="service"
          placeholder="Ex: Corte de cabelo"
          {...register("service")}
        />

        {errors.service && (
          <p className="text-sm text-destructive">
            {errors.service.message}
          </p>
        )}

      </div>


      {/* Data */}

      <div className="space-y-2">

        <Label htmlFor="date">
          Data
        </Label>

        <Input
          id="date"
          type="date"
          {...register("date")}
        />

        {errors.date && (
          <p className="text-sm text-destructive">
            {errors.date.message}
          </p>
        )}

      </div>


      {/* Horário */}

      <div className="space-y-2">

        <Label htmlFor="time">
          Horário
        </Label>

        <Input
          id="time"
          type="time"
          {...register("time")}
        />

        {errors.time && (
          <p className="text-sm text-destructive">
            {errors.time.message}
          </p>
        )}

      </div>


      {/* Status */}

      <div className="space-y-2">

        <Label htmlFor="status">
          Status
        </Label>

        <select
          id="status"
          {...register("status")}
          className="w-full rounded-md border bg-background px-3 py-2 text-sm"
        >

          <option value="scheduled">
            Agendado
          </option>

          <option value="confirmed">
            Confirmado
          </option>

          <option value="completed">
            Concluído
          </option>

          <option value="cancelled">
            Cancelado
          </option>

        </select>

        {errors.status && (
          <p className="text-sm text-destructive">
            {errors.status.message}
          </p>
        )}

      </div>


      {/* Observações */}

      <div className="space-y-2">

        <Label htmlFor="notes">
          Observações
        </Label>

        <textarea
          id="notes"
          placeholder="Observações do agendamento..."
          {...register("notes")}
          className="min-h-24 w-full rounded-md border bg-background px-3 py-2 text-sm"
        />

      </div>


      {/* Botões */}

      <div className="flex justify-end gap-2 pt-4">

        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancelar
        </Button>

        <Button type="submit">
          Salvar Agendamento
        </Button>

      </div>

    </form>
  );
}