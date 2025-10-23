import { useState } from "react";

// Mock alerts data (replace with API call later)
const mockAlerts = [
  {
    id: 1,
    device: "Router-01",
    metric_type: "CPU",
    value: 92,
    threshold: 85,
    severity: "critical",
    status: "open",
    created_at: "2025-09-28T10:00:00Z",
  },
  {
    id: 2,
    device: "Server-Alpha",
    metric_type: "Memory",
    value: 76,
    threshold: 70,
    severity: "warning",
    status: "acknowledged",
    created_at: "2025-09-27T15:20:00Z",
  },
  {
    id: 3,
    device: "UPS-Backup",
    metric_type: "Power",
    value: "Failure",
    threshold: "Running",
    severity: "critical",
    status: "open",
    created_at: "2025-09-27T08:45:00Z",
  },
];

const Alerts = () => {
  const [alerts, setAlerts] = useState(mockAlerts);

  // Update alert status locally (mock only)
  const updateStatus = (id, newStatus) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id ? { ...alert, status: newStatus } : alert
      )
    );
  };

  // Badge styling based on severity
  const severityClass = (severity) => {
    switch (severity) {
      case "critical":
        return "bg-red-600 text-white px-2 py-1 rounded";
      case "warning":
        return "bg-yellow-500 text-black px-2 py-1 rounded";
      case "info":
        return "bg-blue-500 text-white px-2 py-1 rounded";
      default:
        return "bg-gray-400 text-white px-2 py-1 rounded";
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Alerts</h1>

      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 px-3 py-2">Device</th>
            <th className="border border-gray-300 px-3 py-2">Metric</th>
            <th className="border border-gray-300 px-3 py-2">Value</th>
            <th className="border border-gray-300 px-3 py-2">Threshold</th>
            <th className="border border-gray-300 px-3 py-2">Severity</th>
            <th className="border border-gray-300 px-3 py-2">Status</th>
            <th className="border border-gray-300 px-3 py-2">Created At</th>
            <th className="border border-gray-300 px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((alert) => (
            <tr key={alert.id} className="text-center">
              <td className="border border-gray-300 px-3 py-2">{alert.device}</td>
              <td className="border border-gray-300 px-3 py-2">{alert.metric_type}</td>
              <td className="border border-gray-300 px-3 py-2">{alert.value}</td>
              <td className="border border-gray-300 px-3 py-2">{alert.threshold}</td>
              <td className="border border-gray-300 px-3 py-2">
                <span className={severityClass(alert.severity)}>
                  {alert.severity}
                </span>
              </td>
              <td className="border border-gray-300 px-3 py-2">{alert.status}</td>
              <td className="border border-gray-300 px-3 py-2">
                {new Date(alert.created_at).toLocaleString()}
              </td>
              <td className="border border-gray-300 px-3 py-2 space-x-2">
                {alert.status === "open" && (
                  <button
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded"
                    onClick={() => updateStatus(alert.id, "acknowledged")}
                  >
                    Acknowledge
                  </button>
                )}
                {(alert.status === "open" || alert.status === "acknowledged") && (
                  <button
                    className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded"
                    onClick={() => updateStatus(alert.id, "resolved")}
                  >
                    Resolve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Alerts;
