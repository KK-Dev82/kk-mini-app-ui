"use client";

export default function LogoutButton() {
  return (
    <a
      href="/auth/logout"
      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
    >
      Log Out
    </a>
  );
}