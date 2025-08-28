import { LogOut } from "lucide-react";
import { useAuth } from "@/auth/useAuth";

export default function Topbar() {
    const { user, logout } = useAuth();

    return (
        <header className="w-full bg-white shadow-md p-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">Admin Panel</h1>
            <div className="flex items-center gap-4">
                <span className="text-gray-700">{user?.name || "Guest"}</span>
                <button
                    onClick={logout}
                    className="flex items-center gap-2 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </header>
    );
}
