"use client";

import { useFragment } from "react-relay";
import UserCard_user from "@/fragments/UserCard";
import Link from "next/link";
import styles from "./UserCard.module.css";

export default function UserCard({ user }) {
  const data = useFragment(UserCard_user, user);

  return (
    <li className={styles.card}>
      <div className={styles.username}>{data.username}</div>
      <div className={styles.email}>{data.email}</div>

      <div className="mt-2">
        <Link href={`/update-user/${data.id}`} className={styles.responsive}>
          Edit
        </Link>

        <Link href={`/delete-user/${data.id}`} className={styles.responsive}>
          Delete
        </Link>
      </div>
    </li>
  );
}
