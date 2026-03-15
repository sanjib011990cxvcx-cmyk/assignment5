import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";

const geistSans = Geist({
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div
      className={`${geistSans.className} ${geistMono.className} min-h-screen flex items-center justify-center bg-zinc-50 px-6`}
    >
      <div className="max-w-3xl text-center space-y-6">
        <h1 className="text-4xl font-bold text-black">
          Capstone Project: Expense Manager
        </h1>

        <p className="text-lg text-black leading-relaxed">
          Welcome to the final assignment of your journey to mastering Next.js!
          This capstone project will consolidate all the skills you have acquired
          through previous assignments. You will build a robust Expense Manager
          application with authentication, CRUD operations, protected routes,
          and optimized performance.
        </p>
        <Link
          href="/login"
          className="inline-block bg-black text-white px-6 py-3 rounded-lg hover:bg-blue-800"
        >
          Start Managing Expenses
        </Link>
      </div>
    </div>
  );
}
