import { Home, Users, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-gray-900 text-white h-screen p-4 hidden md:block">
            <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
            <nav className="flex flex-col gap-4">
                <Link to="/" className="flex items-center gap-2 hover:text-gray-300">
                    <Home size={18} /> Home
                </Link>
                <Link to="/users" className="flex items-center gap-2 hover:text-gray-300">
                    <Users size={18} /> Users
                </Link>
                <Link to="/enquiries" className="flex items-center gap-2 hover:text-gray-300">
                    <FileText size={18} /> Enquiries
                </Link>
            </nav>
        </aside>
    );
}
