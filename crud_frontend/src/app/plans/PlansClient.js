"use client";

import {
  graphql,
  usePreloadedQuery,
  useQueryLoader,
  useRelayEnvironment,
} from "react-relay";
import { ConnectionHandler } from "relay-runtime";
import { useEffect, useState, useTransition } from "react";

import CreatePlanButton from "@/mutations/CreatePlanMutation";
import DeletePlanButton from "@/mutations/DeletePlanMutation";
import styles from "./PlansClient.module.scss";

export const PlansListQuery = graphql`
  query PlansClientQuery($first: Int!, $after: String, $search: String) {
    plansConnection(first: $first, after: $after, search: $search)
      @connection(key: "PlansList_plansConnection") {
      edges {
        node {
          id
          name
        }
        cursor
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export default function PlansClient({ queryRef }) {
  const [currentQueryRef, loadQuery] = useQueryLoader(PlansListQuery);

  useEffect(() => {
    if (!currentQueryRef) {
      loadQuery(
        {
          first: 10,
        },
        { fetchPolicy: "store-only" }
      );
    }
  }, []);

  const data = usePreloadedQuery(PlansListQuery, currentQueryRef ?? queryRef);

  const [search, setSearch] = useState("");
  const [isPending, startTransition] = useTransition();
  const [searchLoading, setSearchLoading] = useState(false);

  function onSearchChange(e) {
    const value = e.target.value;
    setSearch(value);

    setSearchLoading(true);

    setTimeout(() => {
      loadQuery(
        {
          first: 10,
          search: value || null,
        },
        {
          fetchPolicy: "store-and-network",
        }
      );

      setTimeout(() => {
        setSearchLoading(false);
      }, 400);
    }, 300);
  }

  const relayEnvironment = useRelayEnvironment();

  const connectionId = ConnectionHandler.getConnectionID(
    "client:root",
    "PlansList_plansConnection"
  );

  function onSearchChange(e) {
    const value = e.target.value;
    setSearch(value);

    startTransition(() => {
      setTimeout(() => {
        loadQuery(
          {
            first: 10,
            search: value || null,
          },
          {
            fetchPolicy: "store-and-network",
          }
        );
      }, 600);
    });
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Plans</h2>

      <div style={{ position: "relative", marginBottom: 12 }}>
        <input
          type="text"
          value={search}
          onChange={onSearchChange}
          placeholder="Search plans..."
          style={{ paddingRight: 30 }}
        />
        {isPending && (
          <span
            style={{
              position: "absolute",
              right: 8,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 12,
            }}
          ></span>
        )}
      </div>

      <CreatePlanButton connectionId={connectionId} />

      <ul className="list-unstyled">
        {data.plansConnection.edges.map(({ node }) => {
          const isOptimistic = node.id.startsWith("client:");

          return (
            <li key={node.id}>
              <div className={styles.planCard}>
                <div className={styles.planBody}>
                  <div className={styles.planTitle}>{node.name}</div>

                  <div className={styles.planDates}>
                    {/* Optional: start → end */}
                  </div>

                  {isOptimistic && (
                    <div className={styles.posting}>posting…</div>
                  )}

                  <div className={styles.actions}>
                    <DeletePlanButton
                      planId={node.id}
                      connectionId={connectionId}
                    />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {searchLoading && (
        <span
          style={{
            position: "absolute",
            right: 8,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: 12,
          }}
        ></span>
      )}
    </div>
  );
}
