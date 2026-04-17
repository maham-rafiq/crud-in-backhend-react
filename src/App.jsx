import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:3000/users";

  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    if (editId) {
      await axios.put(`${API}/${editId}`, { name });
      setEditId(null);
    } else {
      await axios.post(API, { name });
    }

    setName("");
    fetchUsers();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchUsers();
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEditId(user.id);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[url('/bg.jpg')] bg-cover bg-center">

      {/* CARD */}
      <div className="w-full max-w-2xl bg-white/95 backdrop-blur-md shadow-2xl rounded-3xl p-5 sm:p-8 md:p-10 border border-gray-100">

        {/* TITLE */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-gray-800">
          User Management
        </h1>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 mb-8 bg-gray-50 p-3 rounded-xl shadow-inner"
        >
          <input
            className="flex-1 w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter user name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg font-medium"
          >
            {editId ? "Update" : "Add"}
          </button>
        </form>

        {/* LIST */}
        <div className="space-y-4">
          {users.length === 0 ? (
            <p className="text-center text-gray-500 text-sm sm:text-base">
              No users found
            </p>
          ) : (
            users.map((user) => (
              <div
                key={user.id}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 bg-white border border-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md transition"
              >
                
                {/* USER INFO */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <span className="text-base sm:text-lg font-medium text-gray-700">
                    {user.name}
                  </span>
                </div>

                {/* BUTTONS */}
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => handleEdit(user)}
                    className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(user.id)}
                    className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    Delete
                  </button>
                </div>

              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}