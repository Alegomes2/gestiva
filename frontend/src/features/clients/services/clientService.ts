import type { Client } from "../types/client";

const clients: Client[] = [];


export const clientService = {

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

    clients.push(newClient);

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


  const updatedClient = {
    ...clients[clientIndex],
    ...clientData,
  };


  clients[clientIndex] = updatedClient;


  return updatedClient;
},


  remove(id: string): Client[] {

  const index = clients.findIndex(
    (client) => client.id === id
  );


  if (index !== -1) {
    clients.splice(index, 1);
  }


  return clients;

},

};