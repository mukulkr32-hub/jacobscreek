import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const hideLoadingScreen = () => {
  const loader = document.getElementById("loading-screen");
  if (loader) {
    loader.classList.add("fade-out");
    setTimeout(() => loader.remove(), 300);
  }
};

createRoot(document.getElementById("root")!).render(<App />);

requestAnimationFrame(() => {
  requestAnimationFrame(hideLoadingScreen);
});
