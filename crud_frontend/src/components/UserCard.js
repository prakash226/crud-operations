"use client";

import { useFragment } from "react-relay";
import UserCard_user from "@/fragments/UserCard";
import Link from "next/link";
import styles from "./UserCard.module.scss";

export default function UserCard({ user }) {
  const data = useFragment(UserCard_user, user);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("sessionToken") : null;

  return (
    <li className={styles.card}>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center">
        <div>
          <div className={styles.username}>
            <Link href={`/users/${data.id}`}>{data.username}</Link>
          </div>
          <div className={styles.email}>{data.email}</div>
        </div>

        {token && (
          <div className="mt-2 mt-md-0">
            <Link
              href={`/update-user/${data.id}`}
              className={styles.actionLink}
            >
              Edit
            </Link>
            <Link
              href={`/delete-user/${data.id}`}
              className={styles.actionLink}
            >
              Delete
            </Link>
          </div>
        )}
      </div>
    </li>
  );
}
