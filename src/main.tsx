import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./app/globals.css";
import { Layout } from "./app/layout";
import Page from "./app/page";
import HiitPage from "./app/hiit";
import LogPage from "./app/log";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Page />} />
          <Route path="hiit" element={<HiitPage />} />
          <Route path="log" element={<LogPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
