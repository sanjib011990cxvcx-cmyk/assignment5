import DashboardLayout from "@/components/DashboardLayout";
import ExpenseForm from "@/components/ExpenseForm";
import { useRouter } from "next/router";
import { readData } from "../../../lib/db";
import toast from "react-hot-toast";

export async function getServerSideProps(context) {

  const { id } = context.params;
  const token = context.req.cookies.token;

  const data = readData();

  const user = data.users.find((u) => u.id == token);

  const expense = data.expenses.find((e) => e.id == id);

  return {
    props: {
      user,
      expense
    }
  };
}

export default function EditExpense({ user, expense }) {

  const router = useRouter();

  const handleSubmit = async (data) => {

    await fetch(`/api/expenses/${expense.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });
    toast.success("Expense updated successfully!");

    router.push("/expenses");
  };

  return (
    <DashboardLayout user={user}>

      <h2 className="text-2xl font-bold mb-4">
        Edit Expense
      </h2>

      <ExpenseForm
        expense={expense}
        onSubmit={handleSubmit}
      />

    </DashboardLayout>
  );
}