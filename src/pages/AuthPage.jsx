import { useState } from "react";
import { Lock, ArrowRight, Navigation, ShieldCheck, Truck } from "lucide-react";

export default function AuthPage({ kitchens, drivers, onLogin }) {
  const [role, setRole] = useState("ADMIN");
  const [identifier, setIdentifier] = useState("admin@optideli.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");

  const defaultKitchenId = kitchens?.[0]?.id || "KIT-01";

  const handleRoleSwitch = (selectedRole) => {
    setRole(selectedRole);
    setError("");
    if (selectedRole === "ADMIN") {
      setIdentifier("admin@optideli.com");
      setPassword("123456");
    } else {
      setIdentifier("DRV01");
      setPassword("1234");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const input = identifier.trim();

    if (!input || !password.trim()) {
      setError("Please enter both your ID/Email and password.");
      return;
    }

    if (role === "DRIVER") {
      const matchedDriver = drivers.find(
        (d) => d.id.toUpperCase() === input.toUpperCase()
      );

      if (!matchedDriver) {
        setError("Driver ID not found. Try DRV01, DRV02, or DRV03.");
        return;
      }

      if (matchedDriver.status !== "APPROVED") {
        setError(`Account (${matchedDriver.name}) is awaiting Admin approval.`);
        return;
      }

      setError("");
      onLogin({
        id: matchedDriver.id,
        name: matchedDriver.name,
        vehicle_number: matchedDriver.vehicle_number,
        role: "DRIVER",
        kitchen_id: defaultKitchenId,
      });
      return;
    }

    // ADMIN login -> opens AdminDashboard directly
    setError("");
    onLogin({
      id: "ADM-01",
      name: input.includes("@") ? input.split("@")[0] : input,
      email: input,
      role: "ADMIN",
      kitchen_id: defaultKitchenId,
    });
  };

  return (
    <div style={{ maxWidth: "420px", margin: "50px auto", padding: "0 16px" }}>
      <div
        style={{
          background: "#ffffff",
          borderRadius: "12px",
          padding: "32px",
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.08)",
          borderTop: role === "ADMIN" ? "5px solid #0f172a" : "5px solid #2563eb",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
          <div style={{ background: "#eff6ff", padding: "10px", borderRadius: "10px" }}>
            <Navigation size={24} color="#2563eb" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: "22px", color: "#0f172a" }}>OptiDeli Sign In</h1>
            <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
              Select your role and log in to your dashboard
            </p>
          </div>
        </div>

        {/* Role Selector Tabs */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
            background: "#f1f5f9",
            padding: "4px",
            borderRadius: "8px",
            marginBottom: "18px",
          }}
        >
          <button
            type="button"
            onClick={() => handleRoleSwitch("ADMIN")}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "9px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "13px",
              background: role === "ADMIN" ? "#ffffff" : "transparent",
              color: role === "ADMIN" ? "#0f172a" : "#64748b",
              boxShadow: role === "ADMIN" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
            }}
          >
            <ShieldCheck size={15} />
            ADMIN
          </button>

          <button
            type="button"
            onClick={() => handleRoleSwitch("DRIVER")}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "9px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "13px",
              background: role === "DRIVER" ? "#ffffff" : "transparent",
              color: role === "DRIVER" ? "#2563eb" : "#64748b",
              boxShadow: role === "DRIVER" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
            }}
          >
            <Truck size={15} />
            DRIVER
          </button>
        </div>

        {error && (
          <div
            style={{
              marginBottom: "14px",
              padding: "10px 12px",
              background: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#b91c1c",
              borderRadius: "6px",
              fontSize: "13px",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "16px" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "6px" }}>
              {role === "ADMIN" ? "Admin Email" : "Driver ID"}
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={role === "ADMIN" ? "admin@optideli.com" : "DRV01"}
              required
              style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px" }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "6px" }}>
              {role === "ADMIN" ? "Password" : "Driver PIN"}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px" }}
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: "6px",
              width: "100%",
              padding: "12px",
              background: role === "ADMIN" ? "#0f172a" : "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              fontWeight: "600",
              fontSize: "15px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >
            <Lock size={16} />
            {role === "ADMIN" ? "Log In as Admin" : "Log In as Driver"}
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
