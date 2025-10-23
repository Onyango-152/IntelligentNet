import React, {useEffect, useState, useRef} from "react";
import { login, register, getCurrentUser } from "../api";
import MetricsChart from "../components/MetricsChart.jsx";
import ChatWidget from "../components/ChatWidget";

export default function DeviceDetail({token, deviceId, back}){
  const [device, setDevice] = useState(null);
  const [metrics, setMetrics] = useState([]);

  useEffect(()=>{
    api.get(`/devices/${deviceId}/`).then(r=>setDevice(r.data));
    // fetch recent device metrics
    // For demo, call /api/devices/:id/metrics not implemented — instead use metrics ingests broadcast via websocket (see below)
    // open websocket:
    const ws = new WebSocket(`ws://localhost:8000/ws/metrics/?token=${token}`);
    ws.onmessage = (e)=>{
      const data = JSON.parse(e.data);
      if(data.type === "metric"){
        const payload = data.payload;
        // payload may be an object with metric as passed by backend; append for charting
        setMetrics(prev => [payload].concat(prev).slice(0,50));
      }
    };
    return ()=> ws.close();
  },[deviceId]);

  return (
    <div>
      <button onClick={back}>← Back</button>
      {!device && <div>Loading...</div>}
      {device && <>
        <h2>{device.name} ({device.device_type})</h2>
        <div>IP: {device.ip_address} | Status: {device.status}</div>
        <div style={{marginTop:20}}>
          <h4>Live Metrics</h4>
          <MetricsChart data={metrics} />
        </div>
        <div style={{marginTop:20}}>
          <h4>AI Troubleshooter</h4>
          <ChatWidget deviceId={deviceId} />
        </div>
      </>}
    </div>
  );
}
