import { Bell, Search } from "lucide-react";

export function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b px-6">
      <div>
        <h2 className="text-lg font-semibold">
          Dashboard
        </h2>

        <p className="text-sm text-muted-foreground">
          Visão geral do seu negócio
        </p>
      </div>


      <div className="flex items-center gap-4">

        <button
          className="
            rounded-lg
            p-2
            hover:bg-muted
          "
        >
          <Search size={20} />
        </button>


        <button
          className="
            relative
            rounded-lg
            p-2
            hover:bg-muted
          "
        >
          <Bell size={20} />

          <span
            className="
              absolute
              right-1
              top-1
              h-2
              w-2
              rounded-full
              bg-primary
            "
          />
        </button>


        <div
          className="
            flex
            items-center
            gap-3
            rounded-lg
            border
            px-3
            py-2
          "
        >
          <div
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-full
              bg-primary
              text-sm
              text-primary-foreground
            "
          >
            AG
          </div>


          <div className="hidden sm:block">
            <p className="text-sm font-medium">
              Alexandre
            </p>

            <p className="text-xs text-muted-foreground">
              Administrador
            </p>
          </div>

        </div>

      </div>
    </header>
  );
}