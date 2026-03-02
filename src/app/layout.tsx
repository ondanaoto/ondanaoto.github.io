import { Outlet } from "react-router";
import { Header } from "@/components/sections/Header";

export function Layout() {
  return (
    <div className="antialiased">
      <Header />
      <Outlet />
    </div>
  );
}
