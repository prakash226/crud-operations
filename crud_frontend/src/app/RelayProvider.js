"use client";

import { RelayEnvironmentProvider } from "react-relay";
import environment from "../RelayEnvironment";

export default function RelayProvider({ children }) {
  return (
    <RelayEnvironmentProvider environment={environment}>
      {children}
    </RelayEnvironmentProvider>
  );
}
