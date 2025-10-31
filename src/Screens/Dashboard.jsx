import React, { useState, useEffect } from "react";
import DashboardLayout from "../Components/DashboardLayout";
import { Card } from "../Components/Card";
import { Target, TrendingUp, BookOpen, Trophy } from "lucide-react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [skills, setSkills] = useState([]);
  const [logs, setLogs] = useState([]);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user._id || user.id;

  // ✅ dynamically set backend base URL
  const base = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const fetchData = async () => {
    try {
      const resSkills = await axios.get(`${base}api/skills/${userId}`);
      const resLogs = await axios.get(`${base}api/logs/${userId}`);

      setSkills(resSkills.data);
      setLogs(resLogs.data);
    } catch (error) {
      console.error("Dashboard data error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchData();
  }, []);

  const totalSkills = skills.length;
  const completedMilestones = skills.filter((s) => s.level >= s.targetLevel).length;
  const totalLogs = logs.length;

  const averageProgress =
    skills.length > 0
      ? Math.round(
          skills.reduce((a, s) => a + (s.level / s.targetLevel) * 100, 0) /
            skills.length
        )
      : 0;

  const stats = [
    {
      id: 1,
      label: "Active Skills",
      value: totalSkills,
      icon: <Target className="w-6 h-6 text-white" />,
      bgColor: "from-indigo-500 to-sky-500",
    },
    {
      id: 2,
      label: "Completed Goals",
      value: completedMilestones,
      icon: <Trophy className="w-6 h-6 text-white" />,
      bgColor: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      label: "Learning Logs",
      value: totalLogs,
      icon: <BookOpen className="w-6 h-6 text-white" />,
      bgColor: "from-purple-500 to-pink-500",
    },
    {
      id: 4,
      label: "Avg Progress",
      value: `${averageProgress}%`,
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      bgColor: "from-orange-500 to-yellow-500",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="px-4 md:px-0">
          <h1 className="text-3xl font-bold mb-2 text-gray-900">
            Welcome back!
          </h1>
          <p className="text-gray-500">Track your learning progress</p>
        </div>

        {/* Stats */}
        <section className="px-4 md:px-0">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {loading
              ? [...Array(4)].map((_, i) => (
                  <Card key={i} className="w-full h-36 p-4 animate-pulse">
                    <div className="h-full bg-gray-200 rounded" />
                  </Card>
                ))
              : stats.map((stat) => (
                  <Card
                    key={stat.id}
                    className="w-full h-40 flex flex-col items-center justify-center text-center bg-white border shadow-sm hover:shadow-md p-4"
                  >
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.bgColor} flex items-center justify-center mb-3`}
                    >
                      {stat.icon}
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      {stat.label}
                    </div>
                  </Card>
                ))}
          </div>
        </section>

        {/* Recent Skills + Quick Actions */}
        <section className="px-4 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Skills */}
            <Card className="p-6 bg-white border border-gray-200">
              <h3 className="text-lg font-semibold mb-4 text-gray-900">
                Recent Skills
              </h3>
              {skills.length === 0 ? (
                <p className="text-gray-500 text-center py-6">
                  No skills added yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {skills.slice(0, 2).map((s) => (
                    <div
                      key={s._id}
                      className="flex items-center justify-between p-3 rounded-lg bg-gray-50"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{s.name}</p>
                        <p className="text-sm text-gray-500">{s.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-800">
                          Level {s.level}/{s.targetLevel}
                        </p>
                        <div className="w-24 h-2 bg-gray-200 rounded-full mt-1">
                          <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full"
                            style={{
                              width: `${(s.level / s.targetLevel) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Quick Actions */}
            <Card className="p-6 bg-white border border-gray-200">
              <h3 className="text-lg font-semibold mb-4 text-gray-900">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Link
                  to="/skill"
                  className="block p-4 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500 flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Add New Skill</p>
                      <p className="text-sm text-gray-500">Track a new skill</p>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/logs"
                  className="block p-4 rounded-lg bg-green-500/10 hover:bg-green-500/20 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Add Log Entry</p>
                      <p className="text-sm text-gray-500">Record progress</p>
                    </div>
                  </div>
                </Link>
              </div>
            </Card>
          </div>
        </section>

        {/* ✅ Skill Level vs Target Line Chart */}
        {skills.length > 0 && (
          <section className="px-4 md:px-0">
            <Card className="p-6 bg-white border border-gray-200">
              <h3 className="text-lg font-semibold mb-4 text-gray-900">
                Skill Level vs Target Progress
              </h3>

              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={skills.map((s) => ({
                    skill: s.name,
                    level: s.level,
                    target: s.targetLevel,
                  }))}
                >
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
                    name="Current Level"
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#F59E0B"
                    strokeWidth={3}
                    name="Target Level"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </section>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
