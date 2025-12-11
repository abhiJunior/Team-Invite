function AdminFinder() {
  const users = [
    {id:0, name:"Abhishek", role:"Admin"},
    { id: 1, name: "Sarah", role: "Member" },
    { id: 2, name: "Mike", role: "Admin" },
    { id: 3, name: "Jess", role: "Member" }
  ];

  const firstAdmin = users.find(user => user.role === "Admin");

  return (
    <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <h2 className="text-lg font-semibold text-blue-700 mb-2">
        First Admin User
      </h2>

      {firstAdmin ? (
        <p className="text-gray-700 text-md">
           <strong>{firstAdmin.name}</strong> is the first Admin in the list.
        </p>
      ) : (
        <p className="text-red-500">No admin found.</p>
      )}
    </div>
  );
}

export default AdminFinder;
