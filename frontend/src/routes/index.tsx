import { createBrowserRouter } from "react-router-dom";
import { Clients } from "@/pages/Clients";
import { Schedule } from "@/pages/Schedule";
import { Finance } from "@/pages/Finance";
import { AI } from "@/pages/AI";
import { Automations } from "@/pages/Automations";
import { Settings } from "@/pages/Settings";
import { MainLayout } from "@/components/layout/MainLayout";
import { Dashboard } from "@/pages/Dashboard";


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