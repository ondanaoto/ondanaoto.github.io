import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Header } from "@/components/sections/Header";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Layout() {
  return (
    <div className="antialiased">
      <ScrollToTop />
      <Header />
      <Outlet />
    </div>
  );
}
