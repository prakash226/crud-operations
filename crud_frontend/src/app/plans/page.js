"use client";

import { loadQuery } from "react-relay";
import environment from "@/RelayEnvironment";
import PlansClient, { PlansListQuery } from "./PlansClient";

export default function PlansPage() {
  const queryRef = loadQuery(environment, PlansListQuery, {
    first: 10,
  });

  return <PlansClient queryRef={queryRef} />;
}
