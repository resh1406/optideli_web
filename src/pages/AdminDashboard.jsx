import { useState } from "react";
import { PlusCircle, MapPin, Truck, Users, CheckCircle, Play, Package } from "lucide-react";
import RouteMap from "../components/RouteMap";

export default function AdminDashboard({
  kitchen,
  drivers,
  setDrivers,
  orders,
  setOrders,
  routes,
  setRoutes,
}) {
  const [activeSection, setActiveSection] = useState("orders");

  // Form state for adding a new order
  const [newOrder, setNewOrder] = useState({
    customer_name: "",
    phone: "",
    delivery_address: "",
    items: "",
    weight_kg: "1.5",
    time_window: "12:30 PM - 01:00 PM",
    latitude: "17.4450",
    longitude: "78.3820",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewOrder((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!newOrder.customer_name.trim() || !newOrder.delivery_address.trim()) return;

    const createdOrder = {
      id: `ORD-${100 + orders.length + 1}`,
      customer_name: newOrder.customer_name.trim(),
      phone: newOrder.phone.trim() || "+91 98765 00000",
      delivery_address: newOrder.delivery_address.trim(),
      items: newOrder.items.trim() || "Standard Combo Meal",
      weight_kg: parseFloat(newOrder.weight_kg) || 1.0,
      time_window: newOrder.time_window,
      latitude: parseFloat(newOrder.latitude) || kitchen.latitude + 0.008,
      longitude: parseFloat(newOrder.longitude) || kitchen.longitude + 0.008,
      status: "PENDING",
    };

    setOrders((prev) => [createdOrder, ...prev]);
    setNewOrder({
      customer_name: "",
      phone: "",
      delivery_address: "",
      items: "",
      weight_kg: "1.5",
      time_window: "12:30 PM - 01:00 PM",
      latitude: "17.4450",
      longitude: "78.3820",
    });
  };

  const handleApproveDriver = (driverId) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === driverId ? { ...d, status: "APPROVED" } : d))
    );
  };

  // Simulates VRPTW assignment of all PENDING orders to approved drivers
  const handleRunOptimization = () => {
    const approvedDrivers = drivers.filter((d) => d.status === "APPROVED");
    const pendingOrders = orders.filter((o) => o.status === "PENDING");

    if (approvedDrivers.length === 0 || pendingOrders.length === 0) {
      alert("Ensure there is at least 1 approved driver and 1 pending order.");
      return;
    }

    const updatedRoutes = [...routes];

    pendingOrders.forEach((order, index) => {
      const targetDriver = approvedDrivers[index % approvedDrivers.length];
      let driverRoute = updatedRoutes.find((r) => r.driver_id === targetDriver.id);

      if (!driverRoute) {
        driverRoute = {
          route_id: `RT-${updatedRoutes.length + 1}`,
          driver_id: targetDriver.id,
          driver_name: targetDriver.name,
          vehicle_number: targetDriver.vehicle_number || "TS09-AB-1234",
          total_distance_km: 4.2,
          estimated_time_mins: 18,
          stops: [],
        };
        updatedRoutes.push(driverRoute);
      }

      driverRoute.stops.push({
        stop_number: driverRoute.stops.length + 1,
        order_id: order.id,
        customer_name: order.customer_name,
        delivery_address: order.delivery_address,
        time_window: order.time_window,
        latitude: order.latitude,
        longitude: order.longitude,
        status: "ASSIGNED",
      });

      driverRoute.total_distance_km = +(driverRoute.total_distance_km + 2.1).toFixed(1);
      driverRoute.estimated_time_mins += 9;
    });

    setRoutes(updatedRoutes);
    setOrders((prev) =>
      prev.map((o) => (o.status === "PENDING" ? { ...o, status: "ASSIGNED" } : o))
    );
    setActiveSection("routes");
  };

  const tabStyle = (tabName) => ({
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px 20px",
    border: "none",
    borderBottom: activeSection === tabName ? "3px solid #2563eb" : "3px solid transparent",
    background: activeSection === tabName ? "#eff6ff" : "#ffffff",
    color: activeSection === tabName ? "#1d4ed8" : "#475569",
    fontWeight: activeSection === tabName ? "700" : "500",
    fontSize: "15px",
    cursor: "pointer",
    borderRadius: "8px 8px 0 0",
  });

  const inputStyle = {
    width: "100%",
    padding: "9px 12px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    fontSize: "14px",
    marginTop: "4px",
  };

  return (
    <div>
      {/* Section Navigation Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #e2e8f0",
          marginBottom: "24px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", gap: "8px" }}>
          <button style={tabStyle("orders")} onClick={() => setActiveSection("orders")}>
            <Package size={18} />
            1. Add & Manage Orders ({orders.length})
          </button>

          <button style={tabStyle("routes")} onClick={() => setActiveSection("routes")}>
            <Truck size={18} />
            2. Assigned Routes ({routes.length})
          </button>

          <button style={tabStyle("drivers")} onClick={() => setActiveSection("drivers")}>
            <Users size={18} />
            3. Driver Approvals ({drivers.filter((d) => d.status === "PENDING").length} Pending)
          </button>
        </div>

        <button
          onClick={handleRunOptimization}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#16a34a",
            color: "#fff",
            border: "none",
            padding: "10px 16px",
            borderRadius: "6px",
            fontWeight: "600",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          <Play size={16} />
          Optimize & Assign Pending Orders
        </button>
      </div>

      {/* SECTION 1: ADD ORDERS & ORDER DETAILS */}
      {activeSection === "orders" && (
        <div style={{ display: "grid", gap: "24px" }}>
          {/* Add New Order Form Card */}
          <div
            style={{
              background: "#fff",
              padding: "24px",
              borderRadius: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ margin: "0 0 16px", fontSize: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
              <PlusCircle size={20} color="#2563eb" />
              Add New Delivery Order
            </h2>

            <form onSubmit={handleAddOrder}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "16px",
                }}
              >
                <div>
                  <label style={{ fontSize: "13px", fontWeight: "600", color: "#334155" }}>
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    name="customer_name"
                    placeholder="e.g., Ananya Sharma"
                    value={newOrder.customer_name}
                    onChange={handleInputChange}
                    required
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "13px", fontWeight: "600", color: "#334155" }}>
                    Customer Phone
                  </label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={newOrder.phone}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "13px", fontWeight: "600", color: "#334155" }}>
                    Order Items / Package Details *
                  </label>
                  <input
                    type="text"
                    name="items"
                    placeholder="e.g., 2x Paneer Biryani, 1x Gulab Jamun"
                    value={newOrder.items}
                    onChange={handleInputChange}
                    required
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "13px", fontWeight: "600", color: "#334155" }}>
                    Delivery Time Window
                  </label>
                  <select
                    name="time_window"
                    value={newOrder.time_window}
                    onChange={handleInputChange}
                    style={inputStyle}
                  >
                    <option value="12:00 PM - 12:30 PM">12:00 PM - 12:30 PM</option>
                    <option value="12:30 PM - 01:00 PM">12:30 PM - 01:00 PM</option>
                    <option value="01:00 PM - 01:30 PM">01:00 PM - 01:30 PM</option>
                    <option value="07:30 PM - 08:00 PM">07:30 PM - 08:00 PM</option>
                    <option value="08:00 PM - 08:30 PM">08:00 PM - 08:30 PM</option>
                  </select>
                </div>

                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={{ fontSize: "13px", fontWeight: "600", color: "#334155" }}>
                    Delivery Address *
                  </label>
                  <input
                    type="text"
                    name="delivery_address"
                    placeholder="Flat 402, Cyber Pearl Apartments, Madhapur"
                    value={newOrder.delivery_address}
                    onChange={handleInputChange}
                    required
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "13px", fontWeight: "600", color: "#334155" }}>
                    Package Weight (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    name="weight_kg"
                    value={newOrder.weight_kg}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "13px", fontWeight: "600", color: "#334155" }}>
                    Latitude
                  </label>
                  <input
                    type="text"
                    name="latitude"
                    value={newOrder.latitude}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "13px", fontWeight: "600", color: "#334155" }}>
                    Longitude
                  </label>
                  <input
                    type="text"
                    name="longitude"
                    value={newOrder.longitude}
                    onChange={handleInputChange}
                    style={inputStyle}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{
                  marginTop: "18px",
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                + Save Order to Queue
              </button>
            </form>
          </div>

          {/* All Orders Table */}
          <div
            style={{
              background: "#fff",
              padding: "24px",
              borderRadius: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              overflowX: "auto",
            }}
          >
            <h3 style={{ margin: "0 0 16px", fontSize: "17px" }}>All Orders Queue</h3>
            <table>
              <thead>
                <tr style={{ background: "#f1f5f9", textAlign: "left", fontSize: "13px", color: "#475569" }}>
                  <th style={{ padding: "10px 12px" }}>Order ID</th>
                  <th style={{ padding: "10px 12px" }}>Customer</th>
                  <th style={{ padding: "10px 12px" }}>Delivery Address</th>
                  <th style={{ padding: "10px 12px" }}>Items / Weight</th>
                  <th style={{ padding: "10px 12px" }}>Time Window</th>
                  <th style={{ padding: "10px 12px" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} style={{ borderBottom: "1px solid #e2e8f0", fontSize: "14px" }}>
                    <td style={{ padding: "12px", fontWeight: "600" }}>{order.id}</td>
                    <td style={{ padding: "12px" }}>
                      <div>{order.customer_name}</div>
                      <div style={{ fontSize: "12px", color: "#64748b" }}>{order.phone || "+91 98765 43210"}</div>
                    </td>
                    <td style={{ padding: "12px" }}>{order.delivery_address}</td>
                    <td style={{ padding: "12px" }}>
                      <div>{order.items || "Meal Box"}</div>
                      <div style={{ fontSize: "12px", color: "#64748b" }}>{order.weight_kg || 1.2} kg</div>
                    </td>
                    <td style={{ padding: "12px" }}>{order.time_window}</td>
                    <td style={{ padding: "12px" }}>
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: "600",
                          background: order.status === "PENDING" ? "#fef3c7" : "#dcfce7",
                          color: order.status === "PENDING" ? "#b45309" : "#15803d",
                        }}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 2: ASSIGNED ROUTES & LIVE MAP */}
      {activeSection === "routes" && (
        <div style={{ display: "grid", gap: "24px" }}>
          {/* Interactive Route Map */}
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ margin: "0 0 12px", fontSize: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
              <MapPin size={20} color="#2563eb" />
              Live Optimized Route Map
            </h2>
            <RouteMap kitchen={kitchen} routes={routes} />
          </div>

          {/* Assigned Routes Breakdown */}
          <div style={{ display: "grid", gap: "16px" }}>
            <h3 style={{ margin: 0, fontSize: "18px" }}>Driver Route Assignments ({routes.length} Active Routes)</h3>

            {routes.length === 0 ? (
              <div style={{ background: "#fff", padding: "24px", borderRadius: "10px", color: "#64748b" }}>
                No routes assigned yet. Add orders and click "Optimize & Assign Pending Orders".
              </div>
            ) : (
              routes.map((route) => (
                <div
                  key={route.route_id}
                  style={{
                    background: "#fff",
                    padding: "20px",
                    borderRadius: "10px",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                    borderLeft: "4px solid #2563eb",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginBottom: "14px",
                      paddingBottom: "12px",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: "16px", color: "#0f172a" }}>
                        {route.route_id} — Driver: {route.driver_name} ({route.driver_id})
                      </strong>
                      <div style={{ fontSize: "13px", color: "#64748b", marginTop: "2px" }}>
                        Vehicle: {route.vehicle_number || "TS09-EV-4021"} • {route.stops.length} Stops
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "16px", fontSize: "14px", fontWeight: "600" }}>
                      <span style={{ background: "#eff6ff", color: "#1d4ed8", padding: "6px 12px", borderRadius: "6px" }}>
                        Distance: {route.total_distance_km} km
                      </span>
                      <span style={{ background: "#f0fdf4", color: "#15803d", padding: "6px 12px", borderRadius: "6px" }}>
                        Est. Time: {route.estimated_time_mins} mins
                      </span>
                    </div>
                  </div>

                  {/* Ordered Stops Table */}
                  <table>
                    <thead>
                      <tr style={{ background: "#f8fafc", textAlign: "left", fontSize: "12px", color: "#475569" }}>
                        <th style={{ padding: "8px 10px" }}>Stop #</th>
                        <th style={{ padding: "8px 10px" }}>Order ID</th>
                        <th style={{ padding: "8px 10px" }}>Customer</th>
                        <th style={{ padding: "8px 10px" }}>Delivery Address</th>
                        <th style={{ padding: "8px 10px" }}>Time Window</th>
                        <th style={{ padding: "8px 10px" }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {route.stops.map((stop) => (
                        <tr key={stop.order_id} style={{ borderBottom: "1px solid #f1f5f9", fontSize: "13px" }}>
                          <td style={{ padding: "10px", fontWeight: "700", color: "#2563eb" }}>
                            #{stop.stop_number}
                          </td>
                          <td style={{ padding: "10px", fontWeight: "600" }}>{stop.order_id}</td>
                          <td style={{ padding: "10px" }}>{stop.customer_name}</td>
                          <td style={{ padding: "10px" }}>{stop.delivery_address}</td>
                          <td style={{ padding: "10px" }}>{stop.time_window}</td>
                          <td style={{ padding: "10px" }}>
                            <span
                              style={{
                                padding: "3px 8px",
                                borderRadius: "999px",
                                fontSize: "11px",
                                fontWeight: "600",
                                background: stop.status === "DELIVERED" ? "#dcfce7" : "#e0f2fe",
                                color: stop.status === "DELIVERED" ? "#15803d" : "#0369a1",
                              }}
                            >
                              {stop.status || "ASSIGNED"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* SECTION 3: DRIVER APPROVALS */}
      {activeSection === "drivers" && (
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "10px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ margin: "0 0 16px", fontSize: "18px" }}>Fleet & Driver Approvals</h2>
          <table>
            <thead>
              <tr style={{ background: "#f1f5f9", textAlign: "left", fontSize: "13px", color: "#475569" }}>
                <th style={{ padding: "10px 12px" }}>Driver ID</th>
                <th style={{ padding: "10px 12px" }}>Name</th>
                <th style={{ padding: "10px 12px" }}>Vehicle</th>
                <th style={{ padding: "10px 12px" }}>Capacity</th>
                <th style={{ padding: "10px 12px" }}>Status</th>
                <th style={{ padding: "10px 12px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {drivers.map((driver) => (
                <tr key={driver.id} style={{ borderBottom: "1px solid #e2e8f0", fontSize: "14px" }}>
                  <td style={{ padding: "12px", fontWeight: "600" }}>{driver.id}</td>
                  <td style={{ padding: "12px" }}>{driver.name}</td>
                  <td style={{ padding: "12px" }}>{driver.vehicle_number || "TS09-XY-8899"}</td>
                  <td style={{ padding: "12px" }}>{driver.capacity_kg || 25} kg</td>
                  <td style={{ padding: "12px" }}>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "999px",
                        fontSize: "12px",
                        fontWeight: "600",
                        background: driver.status === "APPROVED" ? "#dcfce7" : "#fef3c7",
                        color: driver.status === "APPROVED" ? "#15803d" : "#b45309",
                      }}
                    >
                      {driver.status}
                    </span>
                  </td>
                  <td style={{ padding: "12px" }}>
                    {driver.status === "PENDING" ? (
                      <button
                        onClick={() => handleApproveDriver(driver.id)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          background: "#2563eb",
                          color: "#fff",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontSize: "13px",
                        }}
                      >
                        <CheckCircle size={14} />
                        Approve
                      </button>
                    ) : (
                      <span style={{ color: "#64748b", fontSize: "13px" }}>Active</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}