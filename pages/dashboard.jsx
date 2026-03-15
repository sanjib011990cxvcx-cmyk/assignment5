import DashboardLayout from "@/components/DashboardLayout";
import { readData } from "../lib/db";

export async function getServerSideProps(context) {

  const token = context.req.cookies.token;

  const data = readData();
  const user = data.users.find((u) => u.id == token);

  return {
    props: {
      user: user || null
    }
  };
}

export default function Dashboard({ user }) {

  return (
    <DashboardLayout user={user}>

      <div className="bg-white p-8 rounded-lg shadow">

        <h2 className="text-2xl font-bold mb-4">
          Welcome {user?.name} 👋
        </h2>

        <p className="text-gray-600">
          Manage your expenses from your dashboard.
        </p>

      </div>

    </DashboardLayout>
  );
}