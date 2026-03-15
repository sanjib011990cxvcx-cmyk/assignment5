import DashboardLayout from "@/components/DashboardLayout";
import ExpenseForm from "@/components/ExpenseForm";
import { useRouter } from "next/router";
import { readData } from "../../lib/db";
import toast from "react-hot-toast";

export async function getServerSideProps(context) {
  const token = context.req.cookies.token;
  const data = readData();

  const user = data.users.find((u) => u.id == token);

  return {
    props: { user },
  };
}

export default function AddExpense({ user }) {
  const router = useRouter();

  const handleSubmit = async (data) => {
    await fetch("/api/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    toast.success("Expense added successfully!");

    router.push("/expenses");
  };

  return (
    <DashboardLayout user={user}>
      <h2 className="text-2xl font-bold mb-4">Add Expense</h2>

      <ExpenseForm onSubmit={handleSubmit} />
    </DashboardLayout>
  );
}
