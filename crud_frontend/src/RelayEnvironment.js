import { Environment, Network, RecordSource, Store } from "relay-runtime";
import { commitLocalUpdate } from "react-relay";

async function fetchGraphQL(params, variables) {
  let sessionToken = null;

  if (typeof window !== "undefined") {
    sessionToken = localStorage.getItem("sessionToken");
  }

  const response = await fetch("http://localhost:8000/graphql/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(sessionToken && { Authorization: `Bearer ${sessionToken}` }),
    },
    body: JSON.stringify({
      query: params.text,
      variables,
    }),
  });

  return await response.json();
}

const store = new Store(new RecordSource());

const environment = new Environment({
  network: Network.create(fetchGraphQL),
  store,
});

commitLocalUpdate(environment, (store) => {
  const root = store.getRoot();

  if (!root.getLinkedRecords("plans")) {
    root.setLinkedRecords([], "plans");
  }
});

export default environment;
