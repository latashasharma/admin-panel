import { Link } from "react-router-dom";

export default function AdminLayout({ children }) {
    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-lg">
                <div className="p-4 text-2xl font-bold border-b">Admin Panel</div>
                <nav className="mt-6 space-y-2">
                    <Link to="/dashboard" className="block px-4 py-2 hover:bg-gray-200">Dashboard</Link>
                    <Link to="/users" className="block px-4 py-2 hover:bg-gray-200">User Management</Link>
                    <Link to="/enquiries" className="block px-4 py-2 hover:bg-gray-200">Enquiries</Link>
                </nav>
            </aside>

            {/* Main content */}
            <main className="flex-1 p-6">{children}</main>
        </div>
    );
}
