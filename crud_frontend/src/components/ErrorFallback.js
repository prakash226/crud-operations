"use client";

export default function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="container mt-5 text-center">
      <h3 className="text-danger">Something went wrong</h3>

      <p className="text-muted mt-2">
        {error?.message || "Unable to fetch data. Please check your network."}
      </p>

      <button className="btn btn-primary mt-3" onClick={resetErrorBoundary}>
        Retry
      </button>
    </div>
  );
}
