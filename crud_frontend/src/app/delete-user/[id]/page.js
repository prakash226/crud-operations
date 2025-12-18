"use client";

import AuthGuard from "@/components/AuthGuard";
import DeleteUser from "@/components/DeleteUser";

export default function Page() {
  return (
    <AuthGuard>
      <DeleteUser />
    </AuthGuard>
  );
}
