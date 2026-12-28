import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { content } from "./content";
import "./styles.css";

document.title = content.meta.siteTitle;
const description = document.querySelector('meta[name="description"]');
if (description) description.setAttribute("content", content.meta.description);

const root = document.getElementById("root");
if (!root) throw new Error("The portfolio root element is missing.");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);
