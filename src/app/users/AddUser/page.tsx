"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

interface UserInput {
  name: string;
  email: string;
}

interface UserResponse {
  id: string;
  name: string;
  email: string;
  // Add other fields returned by the API if needed
}

const createUser = async (user: UserInput): Promise<UserResponse> => {
  const res = await fetch("/api/users", {
    method: "POST",
    body: JSON.stringify(user),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const errorData = await res.json(); // If your backend returns a message
    throw new Error(errorData.message || "Failed to create user");
  }

  return res.json();
};

export default function AddUser() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error: Error) => {
      alert(error.message);
    },
  });

  const handleAddUser = () => {
    mutation.mutate({ name: "Jane Doe", email: "jane@example.com" });
  };

  return <button onClick={handleAddUser}>Add User</button>;
}
