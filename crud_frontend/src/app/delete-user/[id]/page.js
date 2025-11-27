"use client";

import DeleteUser from "@/components/DeleteUser";

export default function DeleteUserPage({ params }) {
  const { id } = params;

  return (
    <div>
      <h1>Delete User (ID: {id})</h1>
      <DeleteUser userId={id} />
    </div>
  );
}
