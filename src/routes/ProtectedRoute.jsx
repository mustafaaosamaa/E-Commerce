import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children}) {
  const { user, role, loading } = useContext(AuthContext);

  if(loading){
    return <h2>Loading...</h2>
  }

  // Not logged in
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Logged in but not admin
  if (role !== "admin") {
    alert("You are Not Allowed, Explore our Products")
    return <Navigate to="/" />;
  }

  return children;
}