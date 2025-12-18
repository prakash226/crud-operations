"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("sessionToken");
    const expiry = localStorage.getItem("sessionExpiry");

    const isLoggedIn = token && expiry && new Date(expiry) >= new Date();

    if (!isLoggedIn) {
      router.replace("/login");
      return;
    }

    setAllowed(true);
  }, [router]);

  if (!allowed) {
    return null;
  }

  return children;
}
