import { useState } from "react";
import { LogOut } from "lucide-react";
import { mockKitchens, mockDrivers, mockOrders, mockOptimizedRoutes } from "./data/mockData";
import AuthPage from "./pages/AuthPage";
import AdminDashboard from "./pages/AdminDashboard";
import DriverDashboard from "./pages/DriverDashboard";

export default function App() {
  const [user, setUser] = useState(null);
  const [drivers, setDrivers] = useState(mockDrivers);
  const [orders, setOrders] = useState(mockOrders);
  const [routes, setRoutes] = useState(mockOptimizedRoutes);

  const activeKitchen = mockKitchens[0];

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", background: "#f8fafc", paddingTop: "20px", fontFamily: "sans-serif" }}>
        <AuthPage
          kitchens={mockKitchens}
          drivers={drivers}
          onLogin={setUser}
        />
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "sans-serif" }}>
      <header
        style={{
          background: "#0f172a",
          color: "#fff",
          padding: "14px 28px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <strong style={{ fontSize: "18px" }}>OptiDeli</strong> — {activeKitchen.name}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span style={{ fontSize: "14px" }}>
            {user.name} ({user.role})
          </span>
          <button
            onClick={() => setUser(null)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 12px",
              background: "#ef4444",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "600",
            }}
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </header>

      <main style={{ maxWidth: "1100px", margin: "24px auto", padding: "0 20px" }}>
        {user.role === "ADMIN" ? (
          <AdminDashboard
            kitchen={activeKitchen}
            drivers={drivers}
            setDrivers={setDrivers}
            orders={orders}
            setOrders={setOrders}
            routes={routes}
            setRoutes={setRoutes}
          />
        ) : (
          <DriverDashboard
            user={user}
            kitchen={activeKitchen}
            routes={routes}
            setRoutes={setRoutes}
          />
        )}
      </main>
    </div>
  );
}