import { useState } from "react";

import { clientService } from "../services/clientService";
import type { Client } from "../types/client";

export function useClients() {
  const [clients, setClients] = useState<Client[]>(
    clientService.getAll()
  );

  function addClient(client: Omit<Client, "id" | "createdAt">) {
    const newClient = clientService.create(client);

    setClients([...clientService.getAll()]);

    return newClient;
  }

  function removeClient(id: string) {

  const updatedClients = clientService.remove(id);


  setClients([
    ...updatedClients
  ]);

}

function updateClient(
  id: string,
  clientData: Omit<Client, "id" | "createdAt">
) {

  const updatedClient = clientService.update(
    id,
    clientData
  );


  if (!updatedClient) {
    return null;
  }


  setClients([
    ...clientService.getAll()
  ]);


  return updatedClient;
}

  return {
    clients,
    addClient,
    updateClient,
    removeClient
  };
}