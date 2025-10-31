import React from "react";
import Signup from "./Screens/Signup";
import { Route, Routes } from "react-router-dom";
import Login from "./Screens/Login";
import Dashboard from "./Screens/Dashboard";
import AuthRoute from "./Routes/AuthRoute";
import ProtectedRoute from "./Routes/ProtectedRoute";
import Skill from "./Screens/Skills";
import Logs from "./Screens/Logs";
import Analytics from "./Screens/Analytics";

const App = () => {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<AuthRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/skill" element={<Skill />} />
        <Route path="/logs" element={<Logs />} />
        <Route path="/analytics" element={<Analytics />} />
      </Route>
    </Routes>
  );
};

export default App;
