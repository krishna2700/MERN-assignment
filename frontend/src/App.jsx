import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PolicyCalc from "./pages/PolicyCalc";
import Illustration from "./pages/Illustration";
import ProtectedRoute from "./components/ProtectedRoute";
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED ROUTES */}
        <Route
          path="/calculate"
          element={
            <ProtectedRoute>
              <PolicyCalc />
            </ProtectedRoute>
          }
        />

        <Route
          path="/illustration"
          element={
            <ProtectedRoute>
              <Illustration />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
