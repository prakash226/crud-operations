"use client";

import { useEffect, useState } from "react";
import { graphql, useQueryLoader, usePreloadedQuery } from "react-relay/hooks";
import UserCard from "@/components/UserCard";
import styles from "./SearchUser.module.scss";

const SearchUserQuery = graphql`
  query SearchUserQuery($search: String) {
    users(search: $search) {
      id
      ...UserCard_user
    }
  }
`;

export default function SearchUser() {
  const [text, setText] = useState("");
  const [queryRef, loadQuery] = useQueryLoader(SearchUserQuery);

  useEffect(() => {
    if (text.trim() === "") return;

    const debounce = setTimeout(() => {
      loadQuery({ search: text });
    }, 300);

    return () => clearTimeout(debounce);
  }, [text, loadQuery]);

  return (
    <div className={styles.container}>
      <h2 className="mb-3">Search Users</h2>

      <input
        className={`form-control ${styles.input}`}
        placeholder="Type username…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {!text && <p className={styles.noText}>Search for users</p>}

      {queryRef && <Results queryRef={queryRef} text={text} />}
    </div>
  );
}

function Results({ queryRef, text }) {
  const data = usePreloadedQuery(SearchUserQuery, queryRef);

  if (data.users.length === 0) {
    return <p>No users found for "{text}".</p>;
  }

  return (
    <ul className="list-group">
      {data.users.map((u) => (
        <UserCard key={u.id} user={u} />
      ))}
    </ul>
  );
}
