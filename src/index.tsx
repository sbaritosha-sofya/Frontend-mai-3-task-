import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./app/styles/index.css";
import App from "./app/App";
import favicon from "./shared/assets/favicon.svg";

const iconLink = document.createElement("link");
iconLink.rel = "icon";
iconLink.type = "image/svg+xml";
iconLink.href = favicon;
document.head.appendChild(iconLink);

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error('Root element "#root" not found');
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
