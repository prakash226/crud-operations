"use client";

import { deleteUser } from "@/mutations/DeleteUser";
import styles from "./DeleteUser.module.scss";

export default function DeleteUser({ userId }) {
  function handleDelete() {
    deleteUser(
      Number(userId),
      () => alert(`User with ID ${userId} deleted!`),
      (err) => {
        console.error(err);
        alert("Failed to delete user.");
      }
    );
  }

  return (
    <div className={styles.deleteContainer}>
      <h2 className={styles.title}>Delete User</h2>

      <button
        className={`btn btn-danger ${styles.deleteBtn}`}
        onClick={handleDelete}
      >
        Delete User {userId}
      </button>
    </div>
  );
}
