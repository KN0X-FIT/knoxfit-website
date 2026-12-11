import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import { trackEnquiryClick } from "./lib/leadEvents";

document.addEventListener("click", trackEnquiryClick, { capture: true });

const root = document.getElementById("root");
if (!root) throw new Error("Missing app root");

const app = <BrowserRouter><App /></BrowserRouter>;
const path = window.location.pathname.replace(/\/?$/, "/");
if (root.dataset.page === path) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
