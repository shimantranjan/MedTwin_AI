import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { App } from "./App";
import { MedTwinProvider } from "./contexts/MedTwinContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <MedTwinProvider>
        <App />
      </MedTwinProvider>
    </BrowserRouter>
  </React.StrictMode>,
);

