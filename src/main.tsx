import React from "react";
import ReactDOM from "react-dom/client";

import "@/app/styles/globals.css";

import { BootstrapApp } from "@/app/bootstrap/bootstrap-app";

async function enableMocking() {
  if (!import.meta.env.DEV) {
    return;
  }

  const { worker } = await import("./mocks/browser");
  return worker.start({ onUnhandledRequest: "bypass" });
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

enableMocking().then(() => {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <BootstrapApp />
    </React.StrictMode>,
  );
});
