import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout({ children, user }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Header user={user} />

        <main className="p-6">
          {children}
        </main>

      </div>

    </div>
  );
}