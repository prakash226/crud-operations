"use client";

import { graphql, useLazyLoadQuery } from "react-relay";
import UserCard from "@/components/UserCard";

export default function UsersPage() {
  const data = useLazyLoadQuery(
    graphql`
      query pageQuery {
        users {
          id
          ...UserCard_user
        }
      }
    `,
    {}
  );

  return (
    <div>
      <h1>User List</h1>
      <ul>
        {data.users.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </ul>
    </div>
  );
}
