import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "@/layout/AdminLayout";
import Dashboard from "@/pages/Dashboard";
import Users from "@/pages/Users";
import Enquiries from "@/pages/Enquiries";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<AdminLayout />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="users" element={<Users />} />
                    <Route path="enquiries" element={<Enquiries />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
