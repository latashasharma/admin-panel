export default function Users() {
    const users = [
        { id: 1, name: "John Doe", role: "Admin" },
        { id: 2, name: "Jane Smith", role: "Staff" },
    ];

    return (
        <div>
            <h1 className="text-2xl font-semibold mb-4">User Management</h1>
            <table className="w-full bg-white shadow rounded-lg">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="p-2">ID</th>
                        <th className="p-2">Name</th>
                        <th className="p-2">Role</th>
                        <th className="p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u.id} className="border-b">
                            <td className="p-2">{u.id}</td>
                            <td className="p-2">{u.name}</td>
                            <td className="p-2">{u.role}</td>
                            <td className="p-2 space-x-2">
                                <button className="bg-blue-500 text-white px-3 py-1 rounded">Edit</button>
                                <button className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
