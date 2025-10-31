import React, { useEffect, useState } from "react";
import DashboardLayout from "../Components/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "../Components/Card";
import { Plus, Trash2 } from "lucide-react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Skill = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
    level: 0,
    targetLevel: 5,
  });

  // ✅ Get logged-in user ID from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user._id || user.id;

  // ✅ Dynamic base URL (auto switch between local/dev/prod)
  const base = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

  // ✅ Fetch all skills for the user
  const fetchSkills = async () => {
    try {
      const res = await axios.get(`${base}/api/skills/${userId}`);
      setSkills(res.data);
    } catch (error) {
      console.error("Error fetching skills:", error);
      toast.error("Failed to load skills. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  // ✅ Add new skill
  const handleAddSkill = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${base}/api/skills`, {
        ...form,
        userId,
      });
      setSkills([res.data.skill, ...skills]);
      setShowModal(false);
      setForm({
        name: "",
        category: "",
        description: "",
        level: 0,
        targetLevel: 5,
      });

      toast.success(`${res.data.skill.name} has been added successfully!`, {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      console.error("Error adding skill:", error);
      toast.error(error.response?.data?.message || "Failed to add skill. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  // ✅ Delete skill
  const handleDelete = async (id, skillName) => {
    if (!window.confirm(`Are you sure you want to delete "${skillName}"?`)) return;

    try {
      await axios.delete(`${base}/api/skills/${id}`);
      setSkills(skills.filter((s) => s._id !== id));

      toast.success(`${skillName} has been removed successfully!`, {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      console.error("Error deleting skill:", error);
      toast.error("Failed to delete skill. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <DashboardLayout>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 md:px-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Skills</h1>
            <p className="text-gray-500">
              Track your progress and growth over time.
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="mt-4 sm:mt-0 flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-sky-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
          >
            <Plus className="w-5 h-5" />
            Add Skill
          </button>
        </div>

        {/* Skills List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4 md:px-0">
          {loading ? (
            <p className="text-gray-500">Loading skills...</p>
          ) : skills.length === 0 ? (
            <p className="text-gray-500 col-span-full text-center py-6">
              No skills yet. Add one to start your journey!
            </p>
          ) : (
            skills.map((skill) => (
              <Card
                key={skill._id}
                className="relative p-5 bg-white shadow hover:shadow-md transition"
              >
                <CardHeader>
                  <CardTitle>{skill.name}</CardTitle>
                  <p className="text-sm text-gray-500">{skill.category}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-3">
                    {skill.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-medium text-gray-700">
                      Level {skill.level} / {skill.targetLevel}
                    </p>
                    <div className="w-28 h-2 bg-gray-200 rounded-full">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-500"
                        style={{
                          width: `${(skill.level / skill.targetLevel) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
                <button
                  onClick={() => handleDelete(skill._id, skill.name)}
                  className="absolute top-3 right-3 text-red-500 hover:text-red-600"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </Card>
            ))
          )}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-6 relative">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">
                Add New Skill
              </h2>

              <form onSubmit={handleAddSkill} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Skill Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    required
                    className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Select category</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Design">Design</option>
                    <option value="Language">Language</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    rows="3"
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex gap-4">
                  <div className="w-1/2">
                    <label className="block text-sm font-medium text-gray-700">
                      Current Level (0–10)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={form.level}
                      onChange={(e) =>
                        setForm({ ...form, level: Number(e.target.value) })
                      }
                      className="w-full mt-1 p-2 border rounded-md"
                    />
                  </div>
                  <div className="w-1/2">
                    <label className="block text-sm font-medium text-gray-700">
                      Target Level (1–10)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={form.targetLevel}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          targetLevel: Number(e.target.value),
                        })
                      }
                      className="w-full mt-1 p-2 border rounded-md"
                    />
                  </div>
                </div>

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

export default Skill;
