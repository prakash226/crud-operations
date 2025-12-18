"use client";

import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
  const { toggleTheme, isDark } = useTheme();

  return (
    <button
      className="btn btn-outline-secondary border-0 p-2 d-flex align-items-center justify-content-center"
      onClick={toggleTheme}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{ width: "42px", height: "42px" }}
      type="button"
    >
      {isDark ? (
        <i className="bi bi-sun-fill"></i>
      ) : (
        <i className="bi bi-moon-stars-fill"></i>
      )}
    </button>
  );
}
