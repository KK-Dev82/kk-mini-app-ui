"use client";

export default function LoginButton() {
  return (
    <a
      href="/auth/login"
      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-8 rounded-[24px] shadow-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 inline-block"
    >
      SIGN IN
    </a>
  );
}