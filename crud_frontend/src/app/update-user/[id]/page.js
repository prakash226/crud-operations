"use client";

import { useParams } from "next/navigation";
import AuthGuard from "@/components/AuthGuard";
import UpdateUserForm from "@/components/UpdateUserForm";

export default function Page() {
  const params = useParams();
  const userId = params.id;

  if (!userId) {
    return <div className="container mt-4">Invalid User ID</div>;
  }

  return (
    <AuthGuard>
      <UpdateUserForm userId={userId} />
    </AuthGuard>
  );
}
