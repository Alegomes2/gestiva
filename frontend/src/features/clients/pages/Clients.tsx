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
      />


      {clients.length === 0 ? (

        <EmptyState
          title="Nenhum cliente encontrado"
          description="Cadastre seu primeiro cliente para começar."
        />

      ) : (

        <ClientTable
          clients={clients}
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