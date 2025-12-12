"use client";

import { useUser } from "@auth0/nextjs-auth0/client";

export default function Profile() {
  const { user, error, isLoading } = useUser();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>{error.message}</div>;
  if (!user) return null;

  return (
    <div className="bg-gray-100 p-4 rounded-lg">
      <img 
        src={user.picture || ''} 
        alt={user.name || ''} 
        className="w-16 h-16 rounded-full mb-2"
      />
      <h2 className="text-lg font-bold">{user.name}</h2>
      <p className="text-gray-600">{user.email}</p>
    </div>
  );
}