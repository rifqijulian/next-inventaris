import Link from "next/link";
import { handleLogout } from "@/libs/auth/action"; // Import fungsi logout yang baru dibuat

export default function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* --- NAVBAR --- */}
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">Maju Jaya IT</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:text-blue-200 font-medium text-white">
              Beranda
            </Link>
            <Link href="/product" className="hover:text-blue-200 font-medium text-white">
              Product
            </Link>
            
            {/* Ubah Link menjadi Button agar bisa memanggil fungsi handleLogout */}
            <button
              onClick={handleLogout}
              className="hover:text-red-200 text-medium font-medium text-white"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      {/* --- CONTENT --- */}
      <main className="flex-grow p-6">
        {children}
      </main>
    </div>
  );
}