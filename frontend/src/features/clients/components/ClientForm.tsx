import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { clientSchema } from "../schemas/clientSchema";
import type { ClientFormData } from "../schemas/clientSchema";

import type { Client } from "../types/client";

import { useClients } from "../hooks/useClients";


interface ClientFormProps {
  onSuccess: () => void;
  client?: Client;
}


export function ClientForm({
  onSuccess,
  client,
}: ClientFormProps) {


  const {
    addClient,
    updateClient,
  } = useClients();



  const {
    register,
    handleSubmit,
    reset,
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),

    defaultValues: {
      name: client?.name ?? "",
      email: client?.email ?? "",
      phone: client?.phone ?? "",
    },

  });



  function onSubmit(data: ClientFormData) {


    if (client) {

      updateClient(
        client.id,
        data
      );


    } else {

      addClient(data);

    }


    reset();

    onSuccess();

  }



  return (

    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >


      <div className="space-y-2">

        <Label htmlFor="name">
          Nome
        </Label>


        <Input
          id="name"
          placeholder="Nome completo"
          {...register("name")}
        />

      </div>



      <div className="space-y-2">

        <Label htmlFor="email">
          Email
        </Label>


        <Input
          id="email"
          placeholder="email@empresa.com"
          {...register("email")}
        />

      </div>




      <div className="space-y-2">

        <Label htmlFor="phone">
          Telefone
        </Label>


        <Input
          id="phone"
          placeholder="(11) 99999-9999"
          {...register("phone")}
        />

      </div>




      <div className="flex justify-end gap-2 pt-4">


        <Button
          type="button"
          variant="outline"
          onClick={onSuccess}
        >
          Cancelar
        </Button>



        <Button type="submit">

          {client
            ? "Salvar Alterações"
            : "Salvar Cliente"
          }

        </Button>


      </div>


    </form>

  );
}