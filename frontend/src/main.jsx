import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import { BeanProvider } from "./context/BeanContext.jsx";

import "./style.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BeanProvider>
      <App />
    </BeanProvider>
  </StrictMode>
);