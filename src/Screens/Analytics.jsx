import React, { useEffect, useState } from "react";
import DashboardLayout from "../Components/DashboardLayout";
import { Card } from "../Components/Card";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#6366F1", "#22C55E", "#F59E0B", "#EC4899", "#06B6D4", "#8B5CF6"];

const Analytics = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user._id || user.id;

  // ✅ Dynamic base URL (local/dev/prod)
  const base =
    import.meta.env.VITE_API_URL?.replace(/\/$/, "") ||
    "https://skill-learning-backend.vercel.app";

  // ✅ Fetch data
  const fetchData = async () => {
    try {
      const resSkills = await axios.get(`${base}/api/skills/${userId}`);
      setSkills(resSkills.data);
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!userId) return;
    fetchData();

    // 🔄 Optional: refresh every 10s
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  // --- 📊 Data Transformations ---
  const skillProgressData = skills.map((s) => ({
    name: s.name,
    progress: Math.round((s.level / s.targetLevel) * 100),
  }));

  const categoryData = skills.reduce((acc, s) => {
    acc[s.category] = (acc[s.category] || 0) + 1;
    return acc;
  }, {});
  const categoryChart = Object.keys(categoryData).map((c) => ({
    name: c,
    value: categoryData[c],
  }));

  const skillLevelsData = skills.map((s) => ({
    skill: s.name,
    level: s.level,
    target: s.targetLevel,
  }));

  const growthData = skills.map((s) => {
    const progress = Math.round((s.level / s.targetLevel) * 100);
    return {
      skillName: s.name,
      progress,
      remaining: 100 - progress,
    };
  });

  return (
    <DashboardLayout>
      <div className="space-y-8 p-4 md:p-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
          <p className="text-gray-500">
            Visualize your learning journey with clear, data-driven insights.
          </p>
        </div>

        {loading ? (
          <p>Loading analytics...</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Skill Progress */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-900">
                Skill Progress Comparison
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={skillProgressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="progress" fill="#6366F1">
                    {skillProgressData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Skill Growth Trend */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-900">
                Skill Growth Trend
              </h3>
              {growthData.length === 0 ? (
                <p className="text-gray-500 text-center py-12">
                  No skills available yet.
                </p>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={growthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="skillName" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="progress"
                      stroke="#22C55E"
                      strokeWidth={3}
                      name="Progress (%)"
                    />
                    <Line
                      type="monotone"
                      dataKey="remaining"
                      stroke="#EF4444"
                      strokeWidth={3}
                      name="Remaining (%)"
                      strokeDasharray="5 5"
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </Card>

            {/* Skills by Category */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-900">
                Skills by Category
              </h3>
              {categoryChart.length === 0 ? (
                <p className="text-gray-500 text-center py-12">
                  No skills added yet.
                </p>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryChart}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {categoryChart.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Card>

            {/* Skill Level vs Target */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-900">
                Skill Level vs Target
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={skillLevelsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="skill" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="level"
                    stroke="#6366F1"
                    strokeWidth={3}
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#F59E0B"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
