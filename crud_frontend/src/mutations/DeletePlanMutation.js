"use client";

import { graphql, commitMutation } from "react-relay";
import environment from "@/RelayEnvironment";

const mutation = graphql`
  mutation DeletePlanMutation($id: Int!, $connections: [ID!]!) {
    deletePlan(id: $id) @deleteEdge(connections: $connections)
  }
`;

export default function DeletePlanButton({ planId, connectionId }) {
  if (!connectionId) return null;

  function remove() {
    commitMutation(environment, {
      mutation,
      variables: {
        id: Number(planId),
        connections: [connectionId],
      },
    });
  }

  return <button onClick={remove}>Delete</button>;
}
