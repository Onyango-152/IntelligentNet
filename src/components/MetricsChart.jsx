import React from "react";

export default function MetricsChart({ data }) {
  return (
    <div className="metrics-chart">
      <h3>Metrics Chart</h3>
      {data ? (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      ) : (
        <p>No metrics available</p>
      )}
    </div>
  );
}
