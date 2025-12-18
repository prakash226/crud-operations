"use client";

import { useState } from "react";
import { graphql, useLazyLoadQuery, useFragment } from "react-relay";
import Link from "next/link";
import UserCard_user from "@/fragments/UserCard";
import { toggleLike } from "@/mutations/LikeUserMutation";
import styles from "./UserDetailPageClient.module.scss";

const QUERY = graphql`
  query UserDetailPageClientQuery($id: Int!) {
    user(id: $id) {
      ...UserCard_user
    }
  }
`;

export default function UserDetailPageClient({ userId }) {
  const data = useLazyLoadQuery(QUERY, { id: userId });
  const user = useFragment(UserCard_user, data.user);

  const [liked, setLiked] = useState(false);

  const handleToggleLike = () => {
    toggleLike(user.id, user.likesCount, liked);
    setLiked(!liked);
  };

  return (
    <div className={`card ${styles.cardWrapper}`}>
      <div className="row g-0">
        <div className={`col-md-4 ${styles.sidebar}`}>
          <div className={styles.userIconPlaceholder}>
            <i className="bi bi-person-circle"></i>
          </div>

          <button
            className={`btn btn-sm ${styles.likeBtn} ${
              liked ? styles.active : "btn-outline-secondary"
            }`}
            onClick={handleToggleLike}
          >
            {liked ? "♥ Liked" : "♡ Like"}
            <span className="ms-1">({user.likesCount})</span>
          </button>
        </div>

        <div className={`col-md-8 ${styles.mainContent}`}>
          <div className={styles.header}>
            <div>
              <h1>{user.username}</h1>
              <div className={styles.location}>
                {[user.city, user.state, user.country]
                  .filter(Boolean)
                  .join(", ")}
              </div>
            </div>

            <Link href={`/update-user/${user.id}`} className={styles.editBtn}>
              <i className="bi bi-pencil-fill me-2"></i> Edit
            </Link>
          </div>

          <hr className="text-muted opacity-25 mb-4" />

          <div className="row">
            <div className="col-12">
              <div className={styles.fieldGroup}>
                <span className={styles.label}>Email</span>
                <div className={styles.value}>{user.email}</div>
              </div>
            </div>

            <div className="col-sm-4">
              <div className={styles.fieldGroup}>
                <span className={styles.label}>City</span>
                <div className={styles.value}>{user.city || "-"}</div>
              </div>
            </div>

            <div className="col-sm-4">
              <div className={styles.fieldGroup}>
                <span className={styles.label}>State</span>
                <div className={styles.value}>{user.state || "-"}</div>
              </div>
            </div>

            <div className="col-sm-4">
              <div className={styles.fieldGroup}>
                <span className={styles.label}>Country</span>
                <div className={styles.value}>{user.country || "-"}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
