import React from "react";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";

export default function Root() {
  return (
    <HelmetProvider>
      <App />
    </HelmetProvider>
  );
}
