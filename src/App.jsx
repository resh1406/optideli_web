if (!user) {
    return (
      <div style={{ minHeight: "100vh", background: "#f8fafc", paddingTop: "20px", fontFamily: "sans-serif" }}>
        <AuthPage
          kitchens={mockKitchens}
          drivers={drivers}
          setDrivers={setDrivers}
          onLogin={setUser}
        />
      </div>
    );
  }