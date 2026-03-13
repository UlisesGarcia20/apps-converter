import * as React from "react";
import { createRoot } from "react-dom/client";

import "@/styles/global.css";

import { ThemeProvider } from "@/components/core/theme-provider";
import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
