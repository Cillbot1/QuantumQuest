import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Learn from "./pages/Learn";
import Credits from "./pages/Credits";
import Quiz from "./pages/Quiz";

import SchrodinGuess from "./games/SchrodinGuess";
import EntangleMatch from "./games/EntangleMatch";
import CircuitRunner from "./games/CircuitRunner";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/credits" element={<Credits />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <Quiz />
            </ProtectedRoute>
          }
        />

        <Route
          path="/games/schrodin"
          element={
            <ProtectedRoute>
              <SchrodinGuess />
            </ProtectedRoute>
          }
        />

        <Route
          path="/games/entangle"
          element={
            <ProtectedRoute>
              <EntangleMatch />
            </ProtectedRoute>
          }
        />

        <Route
          path="/games/circuit"
          element={
            <ProtectedRoute>
              <CircuitRunner />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}