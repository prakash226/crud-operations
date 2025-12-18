"use client";

import { useEffect } from "react";
import CreateUserForm from "@/components/CreateUserForm";

export default function CreateUserPage() {
  useEffect(() => {
    const token = localStorage.getItem("sessionToken");
    if (!token) {
      window.location.href = "/login";
    }
  }, []);

  return (
    <div>
      <CreateUserForm />
    </div>
  );
}
