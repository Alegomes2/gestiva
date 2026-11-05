

import type { Client } from "../types/client";

const STORAGE_KEY = "flowai_clients";

type Listener = () => void;

const listeners = new Set<Listener>();

function loadClients(): Client[] {
  try {
    const storedClients = localStorage.getItem(STORAGE_KEY);

    if (!storedClients) {
      return [];
    }

    const parsedClients = JSON.parse(storedClients) as Client[];

    return parsedClients.map((client) => ({
      ...client,
      createdAt: new Date(client.createdAt),
    }));
  } catch (error) {
    console.error("Erro ao carregar clientes:", error);
    return [];
  }
}

let clients: Client[] = loadClients();

function saveClients(): void {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(clients)
  );
}

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

export const clientService = {
  subscribe(listener: Listener): () => void {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },

  getAll(): Client[] {
    return clients;
  },

  create(
    clientData: Omit<Client, "id" | "createdAt">
  ): Client {
    const newClient: Client = {
      id: crypto.randomUUID(),
      createdAt: new Date(),
      ...clientData,
    };

    clients = [...clients, newClient];

    saveClients();
    notifyListeners();

    return newClient;
  },

  update(
    id: string,
    clientData: Omit<Client, "id" | "createdAt">
  ): Client | null {
    const clientIndex = clients.findIndex(
      (client) => client.id === id
    );

    if (clientIndex === -1) {
      return null;
    }

    const updatedClient: Client = {
      ...clients[clientIndex],
      ...clientData,
    };

    clients = clients.map((client) =>
      client.id === id ? updatedClient : client
    );

    saveClients();
    notifyListeners();

    return updatedClient;
  },

  remove(id: string): Client[] {
    const clientExists = clients.some(
      (client) => client.id === id
    );

    if (!clientExists) {
      return clients;
    }

    clients = clients.filter(
      (client) => client.id !== id
    );

    saveClients();
    notifyListeners();

    return clients;
  },
};
