import RouteMap from "../components/RouteMap";

export default function DriverDashboard({ user, kitchen, routes, setRoutes }) {
  if (user.approval_status === "PENDING") {
    return (
      <div style={{ padding: "24px", background: "#fef3c7", borderRadius: "8px", color: "#92400e" }}>
        <h3>Account Pending Approval</h3>
        <p>Your registration ({user.driver_id}) is waiting for approval from your Kitchen Admin.</p>
      </div>
    );
  }

  const myRoute = routes.find((r) => r.driver_id === user.driver_id);

  const toggleDelivered = (orderId) => {
    setRoutes(
      routes.map((r) =>
        r.driver_id === user.driver_id
          ? {
              ...r,
              stops: r.stops.map((s) => (s.order_id === orderId ? { ...s, delivered: !s.delivered } : s)),
            }
          : r
      )
    );
  };

  if (!myRoute) {
    return <p>No optimized route assigned yet. Ask the Admin to click "Generate Optimal Routes".</p>;
  }

  return (
    <div>
      <div style={{ marginBottom: "16px", padding: "14px", background: "#eff6ff", borderRadius: "8px" }}>
        <h3 style={{ margin: 0 }}>Assigned Route: {myRoute.route_id}</h3>
        <p style={{ margin: "4px 0 0", fontSize: "14px" }}>
          Total Distance: <strong>{myRoute.total_distance_km} km</strong> | Load: <strong>{myRoute.total_load} boxes</strong>
        </p>
      </div>

      <RouteMap kitchen={kitchen} routes={[myRoute]} />

      <h4 style={{ marginTop: "20px" }}>Your Delivery Stop Sequence</h4>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {myRoute.stops.map((stop) => (
          <div
            key={stop.order_id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              background: stop.delivered ? "#f0fdf4" : "#fff",
            }}
          >
            <div>
              <strong>Stop #{stop.stop_number}: {stop.customer_name}</strong>
              <p style={{ margin: "4px 0", fontSize: "14px" }}>{stop.delivery_address} ({stop.time_window})</p>
            </div>
            <button
              onClick={() => toggleDelivered(stop.order_id)}
              style={{
                padding: "8px 14px",
                borderRadius: "6px",
                border: "none",
                fontWeight: "bold",
                cursor: "pointer",
                background: stop.delivered ? "#16a34a" : "#2563eb",
                color: "#fff",
              }}
            >
              {stop.delivered ? "Delivered ✓" : "Mark Delivered"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}