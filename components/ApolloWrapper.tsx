"use client";

import { useState } from "react";
import { ApolloProvider } from "@apollo/client/react";
import createApolloClient from "@/apollo-client";

export function ApolloWrapper({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => createApolloClient());
  
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}

