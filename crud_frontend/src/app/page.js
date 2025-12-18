"use client";

import { graphql, useLazyLoadQuery, usePaginationFragment } from "react-relay";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import UserCard from "@/components/UserCard";
import ThemeToggle from "@/components/ThemeToggle";
import { UsersPaginationFragment } from "@/fragments/UsersPagination";

export default function UsersPage() {
  const router = useRouter();

  const token =
    typeof window !== "undefined" ? localStorage.getItem("sessionToken") : null;
  const expiry =
    typeof window !== "undefined"
      ? localStorage.getItem("sessionExpiry")
      : null;

  const isLoggedIn = token && expiry && new Date(expiry) >= new Date();

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  const queryData = useLazyLoadQuery(
    graphql`
      query pageQuery($first: Int!, $after: String) {
        ...UsersPaginationFragment
      }
    `,
    {
      first: 5,
      after: null,
    }
  );

  const { data, loadNext, hasNext, isLoadingNext } = usePaginationFragment(
    UsersPaginationFragment,
    queryData
  );

  const loadMoreRef = useRef(null);

  useEffect(() => {
    if (!hasNext || isLoadingNext) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNext && !isLoadingNext) {
          setTimeout(() => (loadNext(5), 400));
        }
      },
      { rootMargin: "200px" }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [hasNext, isLoadingNext, loadNext]);

  return (
    <div className="container mt-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
        <h1>{isLoggedIn ? "User Management" : "Users"}</h1>

        <div className="d-flex gap-2 flex-wrap">
          {isLoggedIn ? (
            <>
              <Link href="/create-user" className="btn btn-success">
                Create User
              </Link>

              <Link href="/search-user" className="btn btn-info">
                Search User
              </Link>

              <ThemeToggle />

              <button className="btn btn-outline-danger" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="btn btn-primary">
              Login with Google
            </Link>
          )}
        </div>
      </div>

      <ul className="list-group">
        {data.usersConnection.edges.map((edge) => (
          <UserCard key={edge.node.id} user={edge.node} />
        ))}
      </ul>

      {isLoadingNext && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" />
        </div>
      )}

      {hasNext && <div ref={loadMoreRef} style={{ height: 1 }} />}

      {!isLoggedIn && (
        <div className="alert alert-info text-center mt-4">
          <p className="mb-2">Login is required to view full user details.</p>
          <Link href="/login" className="btn btn-primary">
            Login with Google
          </Link>
        </div>
      )}
    </div>
  );
}
