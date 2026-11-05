
import { useSyncExternalStore } from "react";

import { clientService } from "../services/clientService";
import type { Client } from "../types/client";

export function useClients() {
  const clients = useSyncExternalStore(
    clientService.subscribe,
    clientService.getAll
  );

  function addClient(
    clientData: Omit<Client, "id" | "createdAt">
  ) {
    return clientService.create(clientData);
  }

  function updateClient(
    id: string,
    clientData: Omit<Client, "id" | "createdAt">
  ) {
    return clientService.update(id, clientData);
  }

  function removeClient(id: string) {
    return clientService.remove(id);
  }

  return {
    clients,
    addClient,
    updateClient,
    removeClient,
  };
}
