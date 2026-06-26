import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./app/globals.css";
import { ThemeProvider } from "./components/theme-provider";
import { Layout } from "./app/layout";
import Page from "./app/page";
import HiitPage from "./app/hiit";
import Math4xLogPage from "./app/math4x-log";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Page />} />
            <Route path="hiit" element={<HiitPage />} />
            <Route path="math4x/log" element={<Math4xLogPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
);
