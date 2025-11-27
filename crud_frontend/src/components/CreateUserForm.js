"use client";

import { useState } from "react";
import { createUser } from "@/mutations/CreateUser";
import styles from "./CreateUserForm.module.css";
export default function CreateUserForm() {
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
      username: form.username,
      email: form.email,
      firstName: form.firstName,
      lastName: form.lastName,
      dateOfBirth: form.dateOfBirth || null,
    };

    createUser(
      inputData,
      () => {
        alert("User created successfully!");
      },
      (err) => {
        console.error(err);
        alert("Error creating user");
      }
    );
  }

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <h2 className={styles.formTitle}>Create New User</h2>

      <div className="mb-3">
        <label className="form-label">Username</label>
        <input
          name="username"
          className="form-control"
          value={form.username}
          onChange={handleInput}
          placeholder="Enter username"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          name="email"
          className="form-control"
          value={form.email}
          onChange={handleInput}
          placeholder="Enter email"
          type="email"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">First Name</label>
        <input
          name="firstName"
          className="form-control"
          value={form.firstName}
          onChange={handleInput}
          placeholder="Enter first name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Last Name</label>
        <input
          name="lastName"
          className="form-control"
          value={form.lastName}
          onChange={handleInput}
          placeholder="Enter last name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Date of Birth</label>
        <input
          type="date"
          name="dateOfBirth"
          className="form-control"
          value={form.dateOfBirth}
          onChange={handleInput}
        />
      </div>

      <button className={`btn btn-primary ${styles.submitBtn}`} type="submit">
        Create User
      </button>
    </form>
  );
}
