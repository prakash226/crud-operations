// "use client";

// import { useState } from "react";
// import { createUser } from "@/mutations/CreateUser";
// import styles from "./CreateUserForm.module.scss";

// export default function CreateUserForm() {
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     firstName: "",
//     lastName: "",
//     dateOfBirth: "",
//   });

//   const [error, setError] = useState({});
//   const [submit, setSubmit] = useState(false);

//   //validate
//   const validate = () => {
//     const newError = {};

//     if (!form.username.trim()) {
//       newError.username = "Username is Required!";
//     } else if (form.username.length < 3) {
//       newError.username = "Username must be at least 3 characters!";
//     }

//     if (!form.email.trim()) {
//       newError.email = "Email is required!";
//     } else {
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!emailRegex.test(form.email)) {
//         newError.email = "Invalid email format. Please check your Email!";
//       }
//     }

//     if (!form.firstName.trim()) {
//       newError.firstName = "Firstname required!";
//     }

//     if (!form.lastName.trim()) {
//       newError.lastName = "Lastname required!";
//     }

//     if (form.dateOfBirth && isNaN(Date.parse(form.dateOfBirth))) {
//       newError.dateOfBirth = "Invalid date.";
//     }

//     return newError;
//   };

//   const handleInput = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setError({ ...error, [e.target.name]: "" });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const foundErrors = validate();
//     if (Object.keys(foundErrors).length > 0) {
//       setError(foundErrors);
//       return;
//     }

//     setSubmit(true);

//     const inputData = {
//       username: form.username,
//       email: form.email,
//       firstName: form.firstName,
//       lastName: form.lastName,
//       dateOfBirth: form.dateOfBirth || null,
//     };

//     createUser(
//       inputData,
//       () => {
//         alert("User created successfully!");
//         setSubmit(false);
//       },
//       (err) => {
//         console.error("MUTATION ERROR:", err);
//         alert("Error creating user");
//         setSubmit(false);
//       }
//     );
//   };

//   return (
//     <form className={styles.formContainer} onSubmit={handleSubmit}>
//       <h2 className={styles.formTitle}>Create User</h2>

//       <div className="mb-3">
//         <label className="form-label">Username</label>
//         <input
//           name="username"
//           className={`form-control ${error.username ? "is-invalid" : ""}`}
//           value={form.username}
//           onChange={handleInput}
//           placeholder="Enter username"
//         />
//         {error.username && (
//           <div className="invalid-feedback">{error.username}</div>
//         )}
//       </div>

//       <div className="mb-3">
//         <label className="form-label">Email</label>
//         <input
//           name="email"
//           className={`form-control ${error.email ? "is-invalid" : ""}`}
//           value={form.email}
//           onChange={handleInput}
//           placeholder="Enter email"
//         />
//         {error.email && <div className="invalid-feedback">{error.email}</div>}
//       </div>

//       <div className="mb-3">
//         <label className="form-label">First Name</label>
//         <input
//           name="firstName"
//           className={`form-control ${error.firstName ? "is-invalid" : ""}`}
//           value={form.firstName}
//           onChange={handleInput}
//           placeholder="Enter first name"
//         />
//         {error.firstName && (
//           <div className="invalid-feedback">{error.firstName}</div>
//         )}
//       </div>

//       <div className="mb-3">
//         <label className="form-label">Last Name</label>
//         <input
//           name="lastName"
//           className={`form-control ${error.lastName ? "is-invalid" : ""}`}
//           value={form.lastName}
//           onChange={handleInput}
//           placeholder="Enter last name"
//         />
//         {error.lastName && (
//           <div className="invalid-feedback">{error.lastName}</div>
//         )}
//       </div>

//       <div className="mb-3">
//         <label className="form-label">Date of Birth</label>
//         <input
//           type="date"
//           name="dateOfBirth"
//           className={`form-control ${error.dateOfBirth ? "is-invalid" : ""}`}
//           value={form.dateOfBirth}
//           onChange={handleInput}
//         />
//         {error.dateOfBirth && (
//           <div className="invalid-feedback">{error.dateOfBirth}</div>
//         )}
//       </div>

//       <button
//         disabled={submit}
//         className={`btn btn-primary ${styles.submitBtn}`}
//         type="submit"
//       >
//         {submit ? "Submitting..." : "Create User"}
//       </button>
//     </form>
//   );
// }

"use client";

import { useState } from "react";
import { createUser } from "@/mutations/CreateUser";
import styles from "./CreateUserForm.module.scss";

export default function CreateUserForm() {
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

  const [error, setError] = useState({});
  const [submit, setSubmit] = useState(false);

  const validate = () => {
    const newError = {};

    if (!form.username.trim()) {
      newError.username = "Username is required";
    } else if (form.username.length < 3) {
      newError.username = "Username must be at least 3 characters";
    }

    if (!form.email.trim()) {
      newError.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        newError.email = "Invalid email format";
      }
    }

    if (!form.firstName.trim()) {
      newError.firstName = "First name is required";
    }

    if (!form.lastName.trim()) {
      newError.lastName = "Last name is required";
    }

    if (form.dateOfBirth && isNaN(Date.parse(form.dateOfBirth))) {
      newError.dateOfBirth = "Invalid date";
    }

    return newError;
  };

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError({ ...error, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const foundErrors = validate();
    if (Object.keys(foundErrors).length > 0) {
      setError(foundErrors);
      return;
    }

    setSubmit(true);

    const inputData = {
      username: form.username,
      email: form.email,
      firstName: form.firstName,
      lastName: form.lastName,
      dateOfBirth: form.dateOfBirth || null,
      city: form.city || null,
      state: form.state || null,
      country: form.country || null,
    };

    createUser(
      inputData,
      () => {
        alert("User created successfully!");
        setSubmit(false);
      },
      (err) => {
        console.error("MUTATION ERROR:", err);
        alert("Error creating user");
        setSubmit(false);
      }
    );
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <h2 className={styles.formTitle}>Create User</h2>

      {/* Username */}
      <inputField
        label="Username"
        name="username"
        value={form.username}
        error={error.username}
        onChange={handleInput}
      />

      {/* Email */}
      <inputField
        label="Email"
        name="email"
        value={form.email}
        error={error.email}
        onChange={handleInput}
      />

      {/* First Name */}
      <inputField
        label="First Name"
        name="firstName"
        value={form.firstName}
        error={error.firstName}
        onChange={handleInput}
      />

      {/* Last Name */}
      <inputField
        label="Last Name"
        name="lastName"
        value={form.lastName}
        error={error.lastName}
        onChange={handleInput}
      />

      {/* Date of Birth */}
      <div className="mb-3">
        <label className="form-label">Date of Birth</label>
        <input
          type="date"
          name="dateOfBirth"
          className={`form-control ${error.dateOfBirth ? "is-invalid" : ""}`}
          value={form.dateOfBirth}
          onChange={handleInput}
        />
        {error.dateOfBirth && (
          <div className="invalid-feedback">{error.dateOfBirth}</div>
        )}
      </div>

      {/* City */}
      <inputField
        label="City"
        name="city"
        value={form.city}
        onChange={handleInput}
      />

      {/* State */}
      <inputField
        label="State"
        name="state"
        value={form.state}
        onChange={handleInput}
      />

      {/* Country */}
      <inputField
        label="Country"
        name="country"
        value={form.country}
        onChange={handleInput}
      />

      <button
        disabled={submit}
        className={`btn btn-primary ${styles.submitBtn}`}
        type="submit"
      >
        {submit ? "Submitting..." : "Create User"}
      </button>
    </form>
  );
}

/* ---------- Helper Component ---------- */

function inputField({ label, name, value, error, onChange }) {
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input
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
