import React, { useEffect, useState } from "react";
import DashboardLayout from "../Components/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "../Components/Card";
import { Plus, Trash2 } from "lucide-react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Logs = () => {
  const [skills, setSkills] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    skillId: "",
    reflection: "",
    progress: 1,
  });

  // ✅ Get logged in user ID
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user._id || user.id;

  // ✅ Dynamic base URL
  const base =
    import.meta.env.VITE_API_URL?.replace(/\/$/, "") ||
    "https://skill-learning-backend.vercel.app";

  // ✅ Fetch all user skills
  const fetchSkills = async () => {
    try {
      const res = await axios.get(`${base}/api/skills/${userId}`);
      setSkills(res.data || []);
    } catch (err) {
      console.error("Error fetching skills:", err);
      toast.error("Failed to load skills.");
    }
  };

  // ✅ Fetch user logs
  const fetchLogs = async () => {
    try {
      const res = await axios.get(`${base}/api/logs/${userId}`);
      setLogs(res.data || []);
    } catch (err) {
      console.error("Error fetching logs:", err);
      toast.error("Failed to load logs.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ On component mount
  useEffect(() => {
    if (!userId) {
      toast.error("Please login");
      setLoading(false);
      return;
    }
    fetchSkills();
    fetchLogs();
  }, []);

  // ✅ Re-fetch skills when modal opens (in case new skills were added)
  useEffect(() => {
    if (showModal) fetchSkills();
  }, [showModal]);

  // ✅ Add Log
  const handleAddLog = async (e) => {
    e.preventDefault();

    if (!form.skillId || !form.reflection.trim()) {
      toast.warning("All fields are required");
      return;
    }

    try {
      const res = await axios.post(`${base}/api/logs`, {
        ...form,
        userId,
      });

      setLogs([res.data.log, ...logs]);
      setShowModal(false);
      setForm({ skillId: "", reflection: "", progress: 1 });
      toast.success("Log added successfully!");
    } catch (err) {
      console.error("Add log error:", err);
      toast.error("Failed to add log.");
    }
  };

  // ✅ Delete log
  const handleDeleteLog = async (id) => {
    if (!window.confirm("Delete this log?")) return;

    try {
      await axios.delete(`${base}/api/logs/${id}`);
      setLogs(logs.filter((l) => l._id !== id));
      toast.success("Log deleted");
    } catch (err) {
      console.error("Delete log error:", err);
      toast.error("Failed to delete log");
    }
  };

  return (
    <DashboardLayout>
      <ToastContainer autoClose={3000} />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 md:px-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Learning Logs</h1>
            <p className="text-gray-500">Track reflections and progress.</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="mt-4 sm:mt-0 flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-sky-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
          >
            <Plus className="w-5 h-5" />
            Add Log
          </button>
        </div>

        {/* Logs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 px-4 md:px-0">
          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : logs.length === 0 ? (
            <p className="text-gray-500 col-span-full text-center py-6">
              No logs yet. Add your first entry!
            </p>
          ) : (
            logs.map((log) => {
              const skill = skills.find((s) => s._id === log.skillId);
              return (
                <Card
                  key={log._id}
                  className="relative p-5 bg-white shadow hover:shadow-md transition"
                >
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                      <span className="font-semibold">
                        {skill?.name || "Skill Deleted"}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(log.createdAt).toLocaleDateString()}
                      </span>
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <p className="text-indigo-600 font-medium mb-2">
                      Progress: +{log.progress}
                    </p>
                    <p className="text-gray-600 text-sm">{log.reflection}</p>
                  </CardContent>

                  <button
                    onClick={() => handleDeleteLog(log._id)}
                    className="absolute top-3 right-3 text-red-500 hover:text-red-600"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </Card>
              );
            })
          )}
        </div>

        {/* Add Log Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-6 relative">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">
                Add Progress Log
              </h2>

              <form onSubmit={handleAddLog} className="space-y-4">
                {/* Skill */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Select Skill
                  </label>
                  <select
                    value={form.skillId}
                    onChange={(e) =>
                      setForm({ ...form, skillId: e.target.value })
                    }
                    required
                    className="w-full mt-1 p-2 border rounded-md focus:ring-indigo-500"
                  >
                    <option value="">Choose skill</option>
                    {skills.length === 0 ? (
                      <option disabled>No skills found</option>
                    ) : (
                      skills.map((s) => (
                        <option key={s._id} value={s._id}>
                          {s.name}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                {/* Progress */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Progress (1–10)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={form.progress}
                    onChange={(e) =>
                      setForm({ ...form, progress: Number(e.target.value) })
                    }
                    required
                    className="w-full mt-1 p-2 border rounded-md"
                  />
                </div>

                {/* Reflection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Reflection
                  </label>
                  <textarea
                    rows="3"
                    value={form.reflection}
                    onChange={(e) =>
                      setForm({ ...form, reflection: e.target.value })
                    }
                    required
                    className="w-full mt-1 p-2 border rounded-md"
                  />
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-sky-500 text-white rounded-md hover:opacity-90"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Logs;
