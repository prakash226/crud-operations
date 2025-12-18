"use client";

import { useState } from "react";
import { updateUser } from "@/mutations/UpdateUser";
import styles from "./UpdateUserForm.module.scss";

export default function UpdateUserForm({ userId }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    city: "",
    state: "",
    country: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (form.username.trim().length > 0 && form.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters.";
    }

    if (form.email.trim().length > 0) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        newErrors.email = "Invalid email format.";
      }
    }

    if (form.firstName.trim().length > 0 && form.firstName.length < 2) {
      newErrors.firstName = "First name must be at least 2 characters.";
    }

    if (form.lastName.trim().length > 0 && form.lastName.length < 2) {
      newErrors.lastName = "Last name must be at least 2 characters.";
    }

    if (form.dateOfBirth && isNaN(Date.parse(form.dateOfBirth))) {
      newErrors.dateOfBirth = "Invalid date.";
    }

    return newErrors;
  };

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const foundErrors = validate();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }

    setSubmitting(true);

    const inputData = {
      username: form.username || null,
      email: form.email || null,
      firstName: form.firstName || null,
      lastName: form.lastName || null,
      dateOfBirth: form.dateOfBirth || null,
      city: form.city || null,
      state: form.state || null,
      country: form.country || null,
    };

    updateUser(
      Number(userId),
      inputData,
      () => {
        setSubmitting(false);
        alert("User updated successfully!");
      },
      (err) => {
        console.error(err);
        setSubmitting(false);
        alert("Failed to update user");
      }
    );
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <h2 className={styles.formTitle}>Update User (ID: {userId})</h2>

      <InputField
        label="New Username"
        name="username"
        value={form.username}
        error={errors.username}
        onChange={handleInput}
      />

      <InputField
        label="New Email"
        name="email"
        type="email"
        value={form.email}
        error={errors.email}
        onChange={handleInput}
      />

      <InputField
        label="New First Name"
        name="firstName"
        value={form.firstName}
        error={errors.firstName}
        onChange={handleInput}
      />

      <InputField
        label="New Last Name"
        name="lastName"
        value={form.lastName}
        error={errors.lastName}
        onChange={handleInput}
      />

      <div className="mb-3">
        <label className="form-label">New Date of Birth</label>
        <input
          type="date"
          name="dateOfBirth"
          className={`form-control ${errors.dateOfBirth ? "is-invalid" : ""}`}
          value={form.dateOfBirth}
          onChange={handleInput}
        />
        {errors.dateOfBirth && (
          <div className="invalid-feedback">{errors.dateOfBirth}</div>
        )}
      </div>

      <InputField
        label="City"
        name="city"
        value={form.city}
        onChange={handleInput}
      />

      <InputField
        label="State"
        name="state"
        value={form.state}
        onChange={handleInput}
      />

      <InputField
        label="Country"
        name="country"
        value={form.country}
        onChange={handleInput}
      />

      <button
        disabled={submitting}
        className={`btn btn-primary ${styles.submitBtn}`}
        type="submit"
      >
        {submitting ? "Updating..." : "Update User"}
      </button>
    </form>
  );
}

function InputField({ label, name, value, error, onChange, type = "text" }) {
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input
        type={type}
        name={name}
        className={`form-control ${error ? "is-invalid" : ""}`}
        value={value}
        onChange={onChange}
        placeholder={`Enter ${label.toLowerCase()}`}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}
