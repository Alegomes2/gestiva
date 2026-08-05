export function Dashboard() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-muted-foreground">
          Acompanhe seus resultados em tempo real.
        </p>
      </div>


      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">
            Clientes
          </p>

          <strong className="text-3xl">
            128
          </strong>
        </div>


        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">
            Agendamentos
          </p>

          <strong className="text-3xl">
            42
          </strong>
        </div>


        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">
            Automações
          </p>

          <strong className="text-3xl">
            15
          </strong>
        </div>


        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">
            Receita
          </p>

          <strong className="text-3xl">
            R$ 8.450
          </strong>
        </div>


      </div>

    </div>
  );
}