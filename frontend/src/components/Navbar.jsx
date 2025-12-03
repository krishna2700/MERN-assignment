import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const path = useLocation().pathname;
  console.log("AUTH CONTEXT:", useContext(AuthContext));

  const navLink = (url, label) =>
    isAuthenticated ? (
      <Link
        to={url}
        className={
          "px-4 py-2 rounded-md transition font-medium " +
          (path === url
            ? "bg-blue-600 text-white"
            : "text-gray-700 hover:bg-gray-200")
        }
      >
        {label}
      </Link>
    ) : null;

  const publicLink = (url, label) => (
    <Link
      to={url}
      className={
        "px-4 py-2 rounded-md transition font-medium " +
        (path === url
          ? "bg-blue-600 text-white"
          : "text-gray-700 hover:bg-gray-200")
      }
    >
      {label}
    </Link>
  );

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-5xl mx-auto flex items-center gap-4 py-3 px-4">
        {/* Left Side Navigation */}
        {!isAuthenticated && publicLink("/", "Login")}
        {!isAuthenticated && publicLink("/register", "Register")}

        {isAuthenticated && navLink("/calculate", "Policy Calc")}
        {isAuthenticated && navLink("/illustration", "Illustration")}

        {/* Right Side Logout Button */}
        {isAuthenticated && (
          <button
            onClick={logout}
            className="ml-auto bg-red-600 text-white px-4 py-2 rounded-md 
                       hover:bg-red-700 transition font-medium"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
