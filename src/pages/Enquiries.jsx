export default function Enquiries() {
    const enquiries = [
        { id: 1, name: "Customer A", status: "New" },
        { id: 2, name: "Customer B", status: "Approved" },
    ];

    return (
        <div>
            <h1 className="text-2xl font-semibold mb-4">Enquiries</h1>
            <table className="w-full bg-white shadow rounded-lg">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="p-2">ID</th>
                        <th className="p-2">Name</th>
                        <th className="p-2">Status</th>
                        <th className="p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {enquiries.map((e) => (
                        <tr key={e.id} className="border-b">
                            <td className="p-2">{e.id}</td>
                            <td className="p-2">{e.name}</td>
                            <td className="p-2">{e.status}</td>
                            <td className="p-2 space-x-2">
                                <button className="bg-green-500 text-white px-3 py-1 rounded">Approve</button>
                                <button className="bg-red-500 text-white px-3 py-1 rounded">Reject</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
