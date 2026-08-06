import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import type { Client } from "../types/client";

import { ClientForm } from "./ClientForm";


interface ClientDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client?: Client;
}


export function ClientDialog({
  open,
  onOpenChange,
  client,
}: ClientDialogProps) {


  return (

    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >

      <DialogContent className="sm:max-w-lg">

        <DialogHeader>

          <DialogTitle>
            Novo Cliente
          </DialogTitle>


          <DialogDescription>
            Cadastre um novo cliente no sistema.
          </DialogDescription>

        </DialogHeader>


        <ClientForm
          client={client}
          onSuccess={() => onOpenChange(false)}
        />

      </DialogContent>

    </Dialog>

  );
}