import DashboardLayout from "@/components/DashboardLayout";
import { readData } from "../../lib/db";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

export async function getServerSideProps(context) {
  const token = context.req.cookies.token;

  const data = readData();

  const user = data.users.find((u) => u.id == token);

  const expenses = data.expenses;

  return {
    props: {
      user: user || null,
      expenses,
    },
  };
}

export default function ExpenseList({ user, expenses }) {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [month, setMonth] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Delete Expense
  const deleteExpense = async (id) => {
    if (!confirm("Delete this expense?")) return;

    const res = await fetch(`/api/expenses/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      toast.success("Expense deleted successfully");
      router.replace(router.asPath);
    } else {
      toast.error("Failed to delete expense");
    }
  };

  // Filter Logic
  const filteredExpenses = expenses.filter((exp) => {
    const matchSearch = exp.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory = category ? exp.category === category : true;

    const matchMonth = month ? exp.date.startsWith(month) : true;

    return matchSearch && matchCategory && matchMonth;
  });

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, month]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredExpenses.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedExpenses = filteredExpenses.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <DashboardLayout user={user}>
      <h2 className="text-2xl font-bold mb-4">Expense List</h2>

      {/* Filters */}
      <div className="flex gap-4 mb-4 flex-wrap">

        {/* Search */}
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded"
        />

        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Categories</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Others">Others</option>
        </select>

        {/* Month Filter */}
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="border p-2 rounded"
        />
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {paginatedExpenses.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-6">
                  No expenses found
                </td>
              </tr>
            )}

            {paginatedExpenses.map((exp) => (
              <tr key={exp.id} className="border-t">
                <td className="p-3">{exp.title}</td>

                <td className="p-3">₹{exp.amount}</td>

                <td className="p-3">{exp.category}</td>

                <td className="p-3">{exp.date}</td>

                <td className="p-3 space-x-3">
                  <button
                    onClick={() => router.push(`/expenses/edit/${exp.id}`)}
                    className="text-blue-600 font-medium"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteExpense(exp.id)}
                    className="text-red-600 font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 p-4">

            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 border rounded ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white"
                    : ""
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>

          </div>
        )}
      </div>
    </DashboardLayout>
  );
}