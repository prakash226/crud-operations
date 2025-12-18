"use client";

import AuthGuard from "@/components/AuthGuard";
import UserDetailPageClient from "@/components/UserDetailPageClient";
import { useParams } from "next/navigation";

export default function Page() {
  const params = useParams();
  const id = Number(params.id);

  return (
    <AuthGuard>
      <UserDetailPageClient userId={id} />
    </AuthGuard>
  );
}
