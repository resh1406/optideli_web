import { useState } from "react";
import { UserPlus, LogIn, ArrowRight, Navigation, ShieldCheck, Truck } from "lucide-react";

export default function AuthPage({ kitchens, drivers, setDrivers, onLogin }) {
  // Default to "SIGNUP" first when not logged in
  const [authMode, setAuthMode] = useState("SIGNUP"); // "SIGNUP" | "LOGIN"
  const [role, setRole] = useState("ADMIN");

  // Shared & Sign-Up fields
  const [fullName, setFullName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const defaultKitchenId = kitchens?.[0]?.id || "KIT-01";

  const handleRoleSwitch = (selectedRole) => {
    setRole(selectedRole);
    setError("");
    setSuccessMsg("");
    if (authMode === "LOGIN") {
      if (selectedRole === "ADMIN") {
        setIdentifier("admin@optideli.com");
        setPassword("123456");
      } else {
        setIdentifier("DRV01");
        setPassword("1234");
      }
    } else {
      setIdentifier("");
      setPassword("");
    }
  };

  const toggleAuthMode = () => {
    const nextMode = authMode === "SIGNUP" ? "LOGIN" : "SIGNUP";
    setAuthMode(nextMode);
    setError("");
    setSuccessMsg("");

    if (nextMode === "LOGIN") {
      setIdentifier(role === "ADMIN" ? "admin@optideli.com" : "DRV01");
      setPassword(role === "ADMIN" ? "123456" : "1234");
    } else {
      setFullName("");
      setIdentifier("");
      setPassword("");
      setVehicleNumber("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const input = identifier.trim();

    if (!input || !password.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    // SIGN UP FLOW
    if (authMode === "SIGNUP") {
      if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }

      if (role === "DRIVER") {
        const newDriverId = `DRV0${(drivers?.length || 0) + 1}`;
        const newDriver = {
          id: newDriverId,
          name: fullName.trim(),
          phone: input,
          vehicle_number: vehicleNumber.trim() || "TS09-NEW-0001",
          capacity_kg: 25,
          status: "PENDING", // New drivers wait for Admin approval
        };

        if (setDrivers) {
          setDrivers((prev) => [...prev, newDriver]);
        }

        setSuccessMsg(
          `Driver account created! Your Driver ID is ${newDriverId}. Switch to Admin to approve this account, then log in.`
        );
        setAuthMode("LOGIN");
        setIdentifier(newDriverId);
        return;
      }

      // Admin Sign Up -> logs straight into Admin Dashboard
      onLogin({
        id: `ADM-${Date.now().toString().slice(-3)}`,
        name: fullName.trim(),
        email: input,
        role: "ADMIN",
        kitchen_id: defaultKitchenId,
      });
      return;
    }

    // LOG IN FLOW
    if (role === "DRIVER") {
      const matchedDriver = drivers?.find(
        (d) => d.id.toUpperCase() === input.toUpperCase()
      );

      if (!matchedDriver) {
        setError("Driver ID not found. Try DRV01, DRV02, or sign up first.");
        return;
      }

      if (matchedDriver.status !== "APPROVED") {
        setError(`Account (${matchedDriver.name}) is awaiting Admin approval.`);
        return;
      }

      onLogin({
        id: matchedDriver.id,
        name: matchedDriver.name,
        vehicle_number: matchedDriver.vehicle_number,
        role: "DRIVER",
        kitchen_id: defaultKitchenId,
      });
      return;
    }

    // Admin Log In
    onLogin({
      id: "ADM-01",
      name: input.includes("@") ? input.split("@")[0] : input,
      email: input,
      role: "ADMIN",
      kitchen_id: defaultKitchenId,
    });
  };

  return (
    <div style={{ maxWidth: "430px", margin: "40px auto", padding: "0 16px" }}>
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
            <h1 style={{ margin: 0, fontSize: "22px", color: "#0f172a" }}>
              {authMode === "SIGNUP" ? "Create OptiDeli Account" : "OptiDeli Sign In"}
            </h1>
            <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
              {authMode === "SIGNUP"
                ? "Sign up to access your role dashboard"
                : "Log in with your existing account"}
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

        {successMsg && (
          <div
            style={{
              marginBottom: "14px",
              padding: "10px 12px",
              background: "#f0fdf4",
              border: "1px solid #bbf7d0",
              color: "#15803d",
              borderRadius: "6px",
              fontSize: "13px",
            }}
          >
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "15px" }}>
          {authMode === "SIGNUP" && (
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "6px" }}>
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={role === "ADMIN" ? "e.g., Reshmitha" : "e.g., Arun Kumar"}
                required
                style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px" }}
              />
            </div>
          )}

          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "6px" }}>
              {authMode === "SIGNUP"
                ? role === "ADMIN"
                  ? "Work Email"
                  : "Phone Number"
                : role === "ADMIN"
                ? "Admin Email"
                : "Driver ID"}
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={
                authMode === "SIGNUP"
                  ? role === "ADMIN"
                    ? "name@optideli.com"
                    : "+91 98765 43210"
                  : role === "ADMIN"
                  ? "admin@optideli.com"
                  : "DRV01"
              }
              required
              style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px" }}
            />
          </div>

          {authMode === "SIGNUP" && role === "DRIVER" && (
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "6px" }}>
                Vehicle Number
              </label>
              <input
                type="text"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                placeholder="e.g., TS09-EV-5521"
                required
                style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px" }}
              />
            </div>
          )}

          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "6px" }}>
              {role === "ADMIN" ? "Password" : "4-Digit PIN"}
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
            {authMode === "SIGNUP" ? <UserPlus size={16} /> : <LogIn size={16} />}
            {authMode === "SIGNUP"
              ? `Sign Up as ${role === "ADMIN" ? "Admin" : "Driver"}`
              : `Log In as ${role === "ADMIN" ? "Admin" : "Driver"}`}
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Bottom Switch Between Sign Up and Log In */}
        <div
          style={{
            marginTop: "20px",
            paddingTop: "16px",
            borderTop: "1px solid #e2e8f0",
            textAlign: "center",
            fontSize: "13px",
            color: "#64748b",
          }}
        >
          {authMode === "SIGNUP" ? "Already have an account? " : "Don't have an account? "}
          <button
            type="button"
            onClick={toggleAuthMode}
            style={{
              background: "none",
              border: "none",
              color: "#2563eb",
              fontWeight: "700",
              cursor: "pointer",
              padding: 0,
              fontSize: "13px",
            }}
          >
            {authMode === "SIGNUP" ? "Log In" : "Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
}