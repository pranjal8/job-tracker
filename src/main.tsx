import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/base.css";
import "./App.css";
import App from "./App";
import { ApplicationsProvider } from "./state/ApplicationContext";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "./auth/AuthContext";
import { ClerkProvider } from "@clerk/react";

console.log("2 main.tsx");
const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element #root not found in index.html");

createRoot(rootElement).render(
  <StrictMode>
    <ClerkProvider>
      <BrowserRouter>
        <AuthProvider>
          <ApplicationsProvider>
            <App />
          </ApplicationsProvider>
        </AuthProvider>
      </BrowserRouter>
    </ClerkProvider>
  </StrictMode>,
);
