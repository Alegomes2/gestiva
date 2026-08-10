import { useState } from "react";
import { useClients } from "@/features/clients";
import { ClientTable } from "../components/ClientTable";
import { Button } from "../../../components/ui/button";
import { PageHeader } from "../../../components/common/PageHeader";
import { EmptyState } from "../../../components/common/EmptyState";
import { SearchInput } from "../../../components/common/SearchInput";
import { ClientDialog } from "../components/ClientDialog";
import type { Client } from "../types/client";


export function Clients() {

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { clients, removeClient } = useClients();
  const [selectedClient, setSelectedClient] = useState<Client | undefined>();
  const [search, setSearch] = useState("");

  const filteredClients = clients.filter((client) => {

    const term = search.toLowerCase();

    return (
      client.name.toLowerCase().includes(term) ||
      client.email.toLowerCase().includes(term) ||
      client.phone.includes(term)
    );

  });

  function handleNewClient() {

    setSelectedClient(undefined);

    setIsDialogOpen(true);

  }



  function handleEditClient(client: Client) {

    setSelectedClient(client);

    setIsDialogOpen(true);

  }


  return (
    <div className="space-y-6 p-6">

      <PageHeader
        title="Clientes"
        description="Gerencie todos os clientes cadastrados."
        action={
          <Button
            onClick={() => setIsDialogOpen(true)}
          >
            + Novo Cliente
          </Button>
        }
      />


      <SearchInput
        placeholder="Pesquisar cliente..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />


      {filteredClients.length === 0 ? (

        <EmptyState
          title="Nenhum cliente encontrado"
          description="Nenhum cliente corresponde à pesquisa."
        />

      ) : (

        <ClientTable
          clients={filteredClients}
          onDelete={removeClient}
          onEdit={handleEditClient}
        />

      )}


      <ClientDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        client={selectedClient}
      />

    </div>
  );
}


export default Clients;