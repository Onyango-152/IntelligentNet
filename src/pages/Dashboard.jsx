import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  return (
    <div className="p-4">
      <h1 className="text-2xl">Welcome, {user?.username}</h1>
      <p className="text-gray-600">Role: {user?.role}</p>
      <div className="mt-4 space-x-4">
        <Link to="/devices" className="text-blue-600">Devices</Link>
        <Link to="/alerts" className="text-blue-600">Alerts</Link>
        {["manager", "admin"].includes(user?.role) && (
          <Link to="/reports" className="text-blue-600">Reports</Link>
        )}
      </div>
    </div>
  );
}
