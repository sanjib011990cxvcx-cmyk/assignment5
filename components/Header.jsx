import { useRouter } from "next/router";

export default function Header({ user }) {

  const router = useRouter();

  const logout = () => {
    document.cookie = "token=; path=/; max-age=0";
    router.push("/login");
  };

  return (
    <header className="bg-white shadow flex justify-between items-center px-6 py-4">

      <h1 className="text-xl font-semibold">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">

        <span>👤 {user?.name}</span>

        <button
          onClick={logout}
          className="bg-black text-white px-4 py-1 rounded"
        >
          Logout
        </button>

      </div>

    </header>
  );
}