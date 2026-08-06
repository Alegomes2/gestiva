import { createBrowserRouter } from "react-router-dom";
import { Clients } from "@/features/clients/pages/Clients";
import { Schedule } from "@/features/schedule/pages/Schedule";
import { Finance } from "@/features/finance/pages/Finance";
import { AI } from "@/features/ai/pages/AI";
import { Automations } from "@/features/automations/pages/Automations";
import { Settings } from "@/features/settings/pages/Settings";
import { MainLayout } from "@/components/layout/MainLayout";
import { Dashboard } from "@/features/dashboard/pages/Dashboard";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Dashboard />,
            },

            {
                path: "clients",
                element: <Clients />,
            },

            {
                path: "schedule",
                element: <Schedule />,
            },

            {
                path: "finance",
                element: <Finance />,
            },

            {
                path: "ai",
                element: <AI />,
            },

            {
                path: "automations",
                element: <Automations />,
            },

            {
                path: "settings",
                element: <Settings />,
            },
        ],
    },
]);