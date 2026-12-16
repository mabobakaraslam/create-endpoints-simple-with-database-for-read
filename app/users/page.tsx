
"use client";

import { useEffect, useState } from "react";

interface UserItem {
  _id: string;
  email: string;
  name: string;
  fname: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

 
useEffect(() => {
  let ignore = false;

  const fetchUsers = async () => {
    try {
      const response = await fetch("/api/users/all");

      if (!response.ok) {
        throw new Error("Could not load users");
      }

      const data: UserItem[] = await response.json();

      if (!ignore) {
        setUsers(data);
      }
    } catch (err) {
      if (!ignore) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      }
    } finally {
      if (!ignore) {
        setLoading(false);
      }
    }
  };

  fetchUsers();

  return () => {
    ignore = true;
  };
}, []);


  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">
        User Management
      </h1>

      {error && (
        <p className="text-red-600 mb-2">{error}</p>
      )}

      {loading && <p>Loading users...</p>}

      {!loading && !error && (
        <div className="space-y-3">
          {users.length === 0 && <p>No users found.</p>}

          {users.map((user) => (
            <div
              key={user._id}
              className="border rounded p-4"
            >
              <p>
                <strong>Name:</strong> {user.name}
              </p>

              <p>
                <strong>Father Name:</strong> {user.fname}
              </p>

              <p>
                <strong>Email:</strong> {user.email}
              </p>

              <p>
                <strong>Status:</strong> {user.status}
              </p>

              <p>
                <strong>Created At:</strong>{" "}
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
