import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// render as the welcome curtain lifts, so the page's entrance is seen
const lifted = (window as { ideareamReady?: Promise<void> }).ideareamReady ?? Promise.resolve();
lifted.then(() => createRoot(document.getElementById("root")!).render(<App />));
