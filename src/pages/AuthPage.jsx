import { useState } from "react";
import { UserPlus, LogIn, ArrowRight, Navigation, ShieldCheck, Truck } from "lucide-react";

export default function AuthPage({ kitchens, drivers, setDrivers, onLogin }) {
  // Starts on SIGNUP first with empty basic fields
  const [isSignUp, setIsSignUp] = useState(true);
  const [role, setRole] = useState("ADMIN");

  const [fullName, setFullName] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const defaultKitchenId = kitchens?.[0]?.id || "KIT-01";

  const switchRole = (newRole) => {
    setRole(newRole);
    setError("");
    setSuccessMsg("");
    setEmailOrPhone("");
    setPassword("");
  };

  const switchMode = () => {
    setIsSignUp((prev) => !prev);
    setError("");
    setSuccessMsg("");
    setFullName("");
    setEmailOrPhone("");
    setPassword("");
    setVehicleNumber("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const contact = emailOrPhone.trim();
    if (!contact || !password.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    // 1. SIGN UP (Default First Screen)
    if (isSignUp) {
      if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }

      if (role === "DRIVER") {
        const newDriverId = `DRV0${(drivers?.length || 0) + 1}`;
        const newDriver = {
          id: newDriverId,
          name: fullName.trim(),
          phone: contact,
          vehicle_number: vehicleNumber.trim() || "TS09-EV-0001",
          capacity_kg: 25,
          status: "PENDING",
        };

        if (setDrivers) {
          setDrivers((prev) => [...prev, newDriver]);
        }

        setSuccessMsg(
          `Signed up! Your Driver ID is ${newDriverId}. Switch to Admin to approve your ID, then Log In.`
        );
        setIsSignUp(false);
        setEmailOrPhone(newDriverId);
        setPassword("");
        return;
      }

      // Admin Sign Up -> enters Admin Dashboard directly
      onLogin({
        id: `ADM-${Date.now().toString().slice(-3)}`,
        name: fullName.trim(),
        email: contact,
        role: "ADMIN",
        kitchen_id: defaultKitchenId,
      });
      return;
    }

    // 2. LOG IN (For existing users)
    if (role === "DRIVER") {
      const found = drivers?.find(
        (d) => d.id.toUpperCase() === contact.toUpperCase()
      );
      if (!found) {
        setError("Driver ID not found. Sign up first or use DRV01.");
        return;
      }
      if (found.status !== "APPROVED") {
        setError(`Driver ${found.name} (${found.id}) is waiting for Admin approval.`);
        return;
      }
      onLogin({
        id: found.id,
        name: found.name,
        vehicle_number: found.vehicle_number,
        role: "DRIVER",
        kitchen_id: defaultKitchenId,
      });
      return;
    }

    // Admin Log In
    onLogin({
      id: "ADM-01",
      name: contact.includes("@") ? contact.split("@")[0] : contact,
      email: contact,
      role: "ADMIN",
      kitchen_id: defaultKitchenId,
    });
  };

  return (
    <div style={{ maxWidth: "430px", margin: "40px auto", padding: "0 16px" }}>
      <div
        style={{
          background: "#ffffff",
          borderRadius: "14px",
          padding: "32px",
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.08)",
          borderTop: role === "ADMIN" ? "5px solid #0f172a" : "5px solid #2563eb",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <div style={{ background: "#eff6ff", padding: "10px", borderRadius: "10px" }}>
            <Navigation size={24} color="#2563eb" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: "22px", color: "#0f172a" }}>
              {isSignUp ? "OptiDeli Sign Up" : "OptiDeli Log In"}
            </h1>
            <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
              {isSignUp
                ? "Create your account to get started"
                : "Welcome back! Enter your credentials"}
            </p>
          </div>
        </div>

        {/* Role Tabs */}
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
            onClick={() => switchRole("ADMIN")}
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
            onClick={() => switchRole("DRIVER")}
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
          <div style={{ marginBottom: "14px", padding: "10px 12px", background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", borderRadius: "6px", fontSize: "13px" }}>
            {error}
          </div>
        )}

        {successMsg && (
          <div style={{ marginBottom: "14px", padding: "10px 12px", background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#15803d", borderRadius: "6px", fontSize: "13px" }}>
            {successMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "14px" }}>
          {isSignUp && (
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "5px" }}>
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={role === "ADMIN" ? "Enter your full name" : "Enter driver full name"}
                required
                style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px", boxSizing: "border-box" }}
              />
            </div>
          )}

          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "5px" }}>
              {isSignUp
                ? role === "ADMIN"
                  ? "Email Address"
                  : "Phone Number"
                : role === "ADMIN"
                ? "Admin Email"
                : "Driver ID"}
            </label>
            <input
              type="text"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              placeholder={
                isSignUp
                  ? role === "ADMIN"
                    ? "you@example.com"
                    : "+91 98765 43210"
                  : role === "ADMIN"
                  ? "you@example.com"
                  : "e.g., DRV01"
              }
              required
              style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px", boxSizing: "border-box" }}
            />
          </div>

          {isSignUp && role === "DRIVER" && (
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "5px" }}>
                Vehicle Number
              </label>
              <input
                type="text"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                placeholder="e.g., AP05-EV-1234"
                required
                style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px", boxSizing: "border-box" }}
              />
            </div>
          )}

          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#334155", marginBottom: "5px" }}>
              {isSignUp ? "Create Password" : "Password"}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
              style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px", boxSizing: "border-box" }}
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
            {isSignUp ? <UserPlus size={16} /> : <LogIn size={16} />}
            {isSignUp
              ? `Sign Up as ${role === "ADMIN" ? "Admin" : "Driver"}`
              : `Log In as ${role === "ADMIN" ? "Admin" : "Driver"}`}
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Bottom Switch */}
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
          {isSignUp ? "Already have an account? " : "New to OptiDeli? "}
          <button
            type="button"
            onClick={switchMode}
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
            {isSignUp ? "Log In" : "Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
}