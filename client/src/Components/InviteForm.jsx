import { useState } from "react";

function InviteForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Member",
    department: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSuccess(false);
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ name: "", email: "", role: "Member", department: "" });
    }, 2000);
  }

  return (
    <div>
      <form 
        onSubmit={handleSubmit}
        className="space-y-4 bg-gray-50 p-6 rounded-xl shadow-sm"
      >
        <div>
          <label className="block text-gray-700 font-medium">Name</label>
          <input
            type="text"
            name="name"
            className="w-full px-4 py-2 mt-1 border rounded-lg"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium">Email</label>
          <input
            type="email"
            name="email"
            className="w-full px-4 py-2 mt-1 border rounded-lg"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium">Role</label>
          <select
            name="role"
            className="w-full px-4 py-2 mt-1 border rounded-lg"
            value={formData.role}
            onChange={handleChange}
          >
            <option>Admin</option>
            <option>Member</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-medium">Department</label>
          <input
            type="text"
            name="department"
            className="w-full px-4 py-2 mt-1 border rounded-lg"
            value={formData.department}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 text-white rounded-lg transition cursor-pointer
            ${loading ? "bg-gray-400" : "bg-indigo-600 hover:bg-indigo-700"}`}
        >
          {loading ? "Inviting..." : "Invite Member"}
        </button>

        {success && (
          <p className="text-green-600 font-medium">
            Team member invited successfully!
          </p>
        )}
      </form>
    </div>
  );
}

export default InviteForm;
