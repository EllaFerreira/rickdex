"use client";

import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

let apolloClient: ApolloClient | null = null;

const createApolloClient = () => {
  if (apolloClient) {
    return apolloClient;
  }

  const httpLink = new HttpLink({
    uri: "https://rickandmortyapi.com/graphql",
  });

  if (typeof window !== "undefined") {
    apolloClient = new ApolloClient({
      link: httpLink,
      cache: new InMemoryCache(),
      ssrMode: false,
    });
    return apolloClient;
  }

  return new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
    ssrMode: true,
  });
};

export default createApolloClient;