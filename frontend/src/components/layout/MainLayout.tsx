import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { Outlet } from "react-router-dom";


export function MainLayout() {

  return (
    <div className="flex min-h-screen">

      <Sidebar />


      <div className="flex flex-1 flex-col">

        <Navbar />


        <main className="flex-1 p-6">

          <Outlet />

        </main>

      </div>

    </div>
  );
}