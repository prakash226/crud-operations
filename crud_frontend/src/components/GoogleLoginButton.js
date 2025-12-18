"use client";

import { GoogleLogin } from "@react-oauth/google";
import { loginWithGoogle } from "@/mutations/LoginWithGoogle";
import { useSearchParams, useRouter } from "next/navigation";

export default function GoogleLoginButton() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const redirectTo = searchParams.get("redirect") || "/";

  function handleGoogleSuccess(res) {
    if (!res?.credential) {
      alert("Google Login failed");
      return;
    }

    loginWithGoogle(
      res.credential,
      (data) => {
        localStorage.setItem("sessionToken", data.token);
        localStorage.setItem("sessionExpiry", data.expiresAt);
        localStorage.setItem("userId", data.userId);

        router.replace(redirectTo);
      },
      () => {
        alert("Login failed");
      }
    );
  }

  return (
    <GoogleLogin
      onSuccess={handleGoogleSuccess}
      onError={() => alert("Google Login Failed")}
    />
  );
}
