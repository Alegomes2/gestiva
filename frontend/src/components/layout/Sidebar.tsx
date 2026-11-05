import {
    LayoutDashboard,
    Users,
    Calendar,
    Bot,
    Settings,
    Workflow,
    Wallet,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
    {
        title: "Dashboard",
        icon: LayoutDashboard,
        path: "/",
    },
    {
        title: "Clientes",
        icon: Users,
        path: "/clients",
    },
    {
        title: "Agenda",
        icon: Calendar,
        path: "/schedule",
    },
    {
        title: "Financeiro",
        icon: Wallet,
        path: "/finance",
    },
    {
        title: "IA",
        icon: Bot,
        path: "/ai",
    },
    {
        title: "Automações",
        icon: Workflow,
        path: "/automations",
    },
    {
        title: "Configurações",
        icon: Settings,
        path: "/settings",
    },
];

export function Sidebar() {
    return (
        <aside className="h-screen w-64 border-r bg-background p-4">
            <div className="mb-8">
                <h1 className="text-2xl font-bold">
                    Gestiva
                </h1>
                <p className="text-sm text-muted-foreground">
                    Automação inteligente
                </p>
            </div>

            <nav className="space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.title}
                            to={item.path}
                            className="
                                    flex
                                    w-full
                                    items-center
                                    gap-3
                                    rounded-lg
                                    px-3
                                    py-2
                                    text-sm
                                    hover:bg-muted"
                                >
                            <Icon size={18} />

                            {item.title}
                        </NavLink>
                    );
                })}
            </nav>
        </aside>
    );
}