"use client";

import { graphql, commitMutation } from "react-relay";
import { useState } from "react";
import environment from "@/RelayEnvironment";

const mutation = graphql`
  mutation CreatePlanMutation($input: PlanInput!, $connections: [ID!]!) {
    createPlan(data: $input)
      @prependNode(connections: $connections, edgeTypeName: "PlanEdge") {
      id
      name
    }
  }
`;

export default function CreatePlanButton({ connectionId }) {
  if (!connectionId) {
    console.log("CreatePlanButton: connectionId missing");
    return null;
  }
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  function create() {
    if (!name || !startDate || !endDate) return;

    commitMutation(environment, {
      mutation,
      variables: {
        input: {
          name,
          startDate,
          endDate,
        },
        connections: [connectionId],
      },
      optimisticResponse: {
        createPlan: {
          id: "client:new-plan",
          name,
        },
      },
    });

    setName("");
    setStartDate("");
    setEndDate("");
  }

  return (
    <div>
      <input
        placeholder="Plan name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
      />

      <input
        type="date"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
      />

      <button onClick={create}>Create Plan</button>
    </div>
  );
}
