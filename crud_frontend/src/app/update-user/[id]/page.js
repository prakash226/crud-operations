"use client";

import UpdateUserForm from "@/components/UpdateUserForm";

export default function UpdateUserPage({ params }) {
  const { id } = params;

  return (
    <div>
      <h1>Update User (ID: {id})</h1>
      <UpdateUserForm userId={id} />
    </div>
  );
}
