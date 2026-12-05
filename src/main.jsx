import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { AuctionProvider } from "./context/AuctionContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <AuctionProvider>
        <App />
      </AuctionProvider>
    </AuthProvider>
  </StrictMode>,
);
