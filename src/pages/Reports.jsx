// src/pages/Reports.jsx
import { useState } from "react";

const Reports = () => {
  // Mock report data (replace with API later)
  const [reports] = useState([
    {
      id: 1,
      type: "Uptime",
      description: "Average uptime for September",
      value: "99.2%",
    },
    {
      id: 2,
      type: "CPU Load",
      description: "Average CPU load across servers",
      value: "62%",
    },
    {
      id: 3,
      type: "Technician Logs",
      description: "Issues resolved by technicians this week",
      value: "15 tickets",
    },
  ]);

  const handleExportCSV = () => {
    // In real app: fetch `/api/reports/export/`
    alert("CSV export triggered (mock)");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Reports</h1>

      <table className="w-full border-collapse border border-gray-300 mb-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 px-3 py-2">Type</th>
            <th className="border border-gray-300 px-3 py-2">Description</th>
            <th className="border border-gray-300 px-3 py-2">Value</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr key={report.id} className="text-center">
              <td className="border border-gray-300 px-3 py-2">{report.type}</td>
              <td className="border border-gray-300 px-3 py-2">{report.description}</td>
              <td className="border border-gray-300 px-3 py-2">{report.value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={handleExportCSV}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
      >
        Export CSV
      </button>
    </div>
  );
};

export default Reports; // ✅ Default export
