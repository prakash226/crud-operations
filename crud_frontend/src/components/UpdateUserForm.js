"use client";

import { useState } from "react";
import { updateUser } from "@/mutations/UpdateUser";
import styles from "./UpdateUserForm.module.css";

export default function UpdateUserForm({ userId }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    dateOfBirth: "",
  });

  function handleInput(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const inputData = {
      username: form.username || null,
      email: form.email || null,
      firstName: form.firstName || null,
      lastName: form.lastName || null,
      dateOfBirth: form.dateOfBirth || null,
    };

    updateUser(
      Number(userId),
      inputData,
      () => alert("User updated successfully!"),
      (err) => {
        console.error(err);
        alert("Failed to update user");
      }
    );
  }

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <h2 className={styles.formTitle}>Update User (ID: {userId})</h2>

      <div className="mb-3">
        <label className="form-label">New Username</label>
        <input
          name="username"
          className="form-control"
          value={form.username}
          onChange={handleInput}
          placeholder="Enter new username"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">New Email</label>
        <input
          name="email"
          className="form-control"
          value={form.email}
          onChange={handleInput}
          placeholder="Enter new email"
          type="email"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">New First Name</label>
        <input
          name="firstName"
          className="form-control"
          value={form.firstName}
          onChange={handleInput}
          placeholder="Enter new first name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">New Last Name</label>
        <input
          name="lastName"
          className="form-control"
          value={form.lastName}
          onChange={handleInput}
          placeholder="Enter new last name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">New Date of Birth</label>
        <input
          type="date"
          name="dateOfBirth"
          className="form-control"
          value={form.dateOfBirth}
          onChange={handleInput}
        />
      </div>

      <button className={`btn btn-primary ${styles.submitBtn}`} type="submit">
        Update User
      </button>
    </form>
  );
}
