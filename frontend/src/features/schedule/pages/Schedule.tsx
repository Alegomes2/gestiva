
import { useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { SearchInput } from "@/components/common/SearchInput";

import { ScheduleDialog } from "../components/ScheduleDialog";
import { ScheduleTable } from "../components/ScheduleTable";

import { useClients } from "@/features/clients/hooks/useClients";
import { useSchedule } from "../hooks/useSchedule";

import type { ScheduleFormData } from "../schemas/scheduleSchema";
import type { Schedule } from "../types/schedule";

export function Schedule() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [selectedSchedule, setSelectedSchedule] =
    useState<Schedule | undefined>();

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("all");

  const { clients } = useClients();

  const {
    schedules,
    addSchedule,
    updateSchedule,
    removeSchedule,
  } = useSchedule();

  function handleEditSchedule(schedule: Schedule) {
    setSelectedSchedule(schedule);
    setIsDialogOpen(true);
  }

  function handleSubmitSchedule(
    data: ScheduleFormData
  ) {
    if (selectedSchedule) {
      updateSchedule(
        selectedSchedule.id,
        data
      );
    } else {
      addSchedule(data);
    }

    setIsDialogOpen(false);
    setSelectedSchedule(undefined);
  }

  const filteredSchedules = schedules.filter(
    (schedule) => {
      const client = clients.find(
        (client) =>
          client.id === schedule.clientId
      );

      const clientName =
        client?.name.toLowerCase() ?? "";

      const serviceName =
        schedule.service.toLowerCase();

      const searchValue =
        search.toLowerCase();

      const matchesSearch =
        clientName.includes(searchValue) ||
        serviceName.includes(searchValue);

      const matchesStatus =
        statusFilter === "all" ||
        schedule.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    }
  );

  function handleClearFilters() {
    setSearch("");
    setStatusFilter("all");
  }

  return (
    <div className="space-y-6 p-6">

      <PageHeader
        title="Agenda"
        description="Gerencie seus agendamentos."
        action={
          <ScheduleDialog
            clients={clients}
            open={isDialogOpen}
            onOpenChange={(open) => {
              setIsDialogOpen(open);

              if (!open) {
                setSelectedSchedule(undefined);
              }
            }}
            onSubmit={handleSubmitSchedule}
            schedule={selectedSchedule}
          />
        }
      />

      <div className="flex flex-col gap-4 md:flex-row">

        <div className="flex-1">
          <SearchInput
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Buscar por cliente ou serviço..."
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value)
          }
          className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm md:w-[200px]"
        >
          <option value="all">
            Todos os status
          </option>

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

      </div>

      <div className="rounded-lg border p-6">

        {filteredSchedules.length === 0 ? (

          <div className="flex flex-col items-center gap-3 py-8 text-center">

            {schedules.length === 0 ? (

              <p className="text-sm text-muted-foreground">
                Nenhum agendamento cadastrado.
              </p>

            ) : (

              <>
                <p className="text-sm text-muted-foreground">
                  Nenhum agendamento encontrado.
                </p>

                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-sm font-medium underline underline-offset-4"
                >
                  Limpar filtros
                </button>
              </>

            )}

          </div>

        ) : (

          <ScheduleTable
            schedules={filteredSchedules}
            clients={clients}
            onDelete={removeSchedule}
            onEdit={handleEditSchedule}
          />

        )}

      </div>

    </div>
  );
}

export default Schedule;