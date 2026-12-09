# Gestiva

> **Status: pausado / interrompido.** O Gestiva foi interrompido pelo Alexandre para focar no sistema de agendamento da barbearia — o primeiro produto dele para vender e ganhar dinheiro. A tela principal ainda não renderiza: o `App.tsx` atual retorna `null`. Não há backend neste repositório.

Plataforma SaaS de gestão e automação inteligente, em React + TypeScript. O objetivo é reunir gestão de clientes, agenda, financeiro e automações em uma única interface. **Projeto pausado: o foco atual do Alexandre é o sistema de agendamento (AGS Barbearia), seu primeiro produto comercial.**

Repositório: https://github.com/Alegomes2/gestiva

## O que é

Uma aplicação frontend de gestão empresarial, organizada por funcionalidades, com:

- Gestão de clientes, com busca, filtros, edição e exclusão de registros
- Formulários com validação
- Componentes reutilizáveis
- Arquitetura organizada por funcionalidades (`features/`)

Módulos existentes em `frontend/src/features/`: `ai`, `automations`, `clients`, `dashboard`, `finance`, `schedule` e `settings`. Camada de serviços em `frontend/src/services/`: `api`, `auth`, `clients` e `schedule`.

> Atenção: a existência das pastas não significa que os módulos estejam ligados ou funcionais. Verificado em 09/12/2026: `frontend/src/App.tsx` retorna `null` e `frontend/src/services/api.ts` está vazio (0 bytes).

## Stack

Verificada em `frontend/package.json`:

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- shadcn/ui + Radix UI
- TanStack React Query
- React Hook Form + Zod
- Axios
- React Router 7
- Lucide React

## Como rodar

Os comandos devem ser executados dentro da pasta `frontend/` — o `package.json` da raiz está incompleto (sem `name`, `version` e `scripts`) e não deve ser usado como referência.

```bash
cd frontend
npm install
npm run dev
```

Outros scripts verificados em `frontend/package.json`:

```bash
npm run build    # tsc -b && vite build
npm run lint     # eslint .
npm run preview  # vite preview
```

Não há script de testes neste projeto.

## Estrutura

```text
gestiva/
├── frontend/
│   ├── package.json        # package.json real do projeto
│   ├── src/
│   │   ├── App.tsx         # atualmente retorna null — tela principal a ligar
│   │   ├── features/       # ai, automations, clients, dashboard, finance, schedule, settings
│   │   └── services/       # api, auth, clients, schedule
│   └── .env.example        # vazio no momento
├── package.json            # incompleto — sem name, version e scripts
└── docker-compose.yml      # vazio no momento
```

## Próximos passos

- Projeto pausado por decisão do autor para focar no sistema de agendamento (AGS Barbearia), primeiro produto comercial — retomada do Gestiva sem data definida
- Ligar o `App.tsx` às rotas e aos módulos de `features/`
- Implementar a camada de `services/` (hoje `api.ts` está vazio)
- Definir o backend do projeto ou documentar explicitamente que é frontend-only
- Corrigir o `package.json` da raiz (ou removê-lo) e remover o lockfile duplicado (`package-lock.json` + `pnpm-lock.yaml`)
- Preencher ou remover os arquivos vazios commitados (`docker-compose.yml`, `frontend/.env.example`, `frontend/.env`)

## Status — o que ainda falta confirmar

- Se existe backend próprio do Gestiva fora deste repositório (nenhum backend foi encontrado aqui)
- O conteúdo e o estado real dos demais arquivos de `services/` (`auth.ts`, `clients.ts`, `schedule.ts`) e dos módulos de `features/`
- Se o `docker-compose.yml` vazio será usado ou removido

---
