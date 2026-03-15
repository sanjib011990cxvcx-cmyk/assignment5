import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-lg">

      <div className="p-6 border-b">
        <h2 className="text-xl font-bold">
          Expense Manager
        </h2>
      </div>

      <nav className="p-4 space-y-3">

        <Link
          href="/dashboard"
          className="block hover:bg-gray-100 p-2 rounded"
        >
          Dashboard
        </Link>

        <Link
          href="/expenses/add"
          className="block hover:bg-gray-100 p-2 rounded"
        >
          Add Expense
        </Link>

        <Link
          href="/expenses"
          className="block hover:bg-gray-100 p-2 rounded"
        >
          Expense List
        </Link>

      </nav>
    </aside>
  );
}