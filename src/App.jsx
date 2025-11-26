import { useEffect, useState } from "react";

export default function FakeScroll() {
  const [debugInfo, setDebugInfo] = useState("");

  useEffect(() => {
    // Prevent closing on vertical swipe
    try {
      // Attempt to use native Telegram WebApp object if available
      if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.ready();
        window.Telegram.WebApp.disableVerticalSwipes();
        setDebugInfo("WebApp found and configured.");
      } else {
        setDebugInfo("WebApp not found (running in browser?)");
      }
    } catch (e) {
      console.error("Error configuring WebApp:", e);
      setDebugInfo(`Error: ${e.message}`);
    }

    const keepScrolled = () => {
      if (window.scrollY === 0) {
        window.scrollTo(0, 1);
      }
    };

    // Initial scroll
    window.scrollTo(0, 1);

    // Maintain scroll position on touchstart
    window.addEventListener("touchstart", keepScrolled);

    return () => {
      window.removeEventListener("touchstart", keepScrolled);
    };
  }, []);

  return (
    <div style={{
      height: "calc(100vh + 200px)",
      background: "#101010",
      color: "white",
      fontFamily: "sans-serif",
      margin: 0,
      padding: 0
    }}>
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        padding: "20px",
        background: "#101010",
        zIndex: 100,
        textAlign: "center",
        borderBottom: "1px solid #333"
      }}>
        <h1 style={{ margin: 0, fontSize: "20px" }}>Fake Scroll Test</h1>
      </div>

      <div style={{
        paddingTop: "80px", // Space for fixed header
        paddingBottom: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        <div style={{
          width: "90%",
          height: "1500px",
          background: "linear-gradient(180deg, #222 0%, #000 100%)",
          borderRadius: "12px",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          paddingTop: "20px"
        }}>
          <p style={{ color: "#666" }}>Scroll content area (1500px)</p>
        </div>
      </div>
    </div>
  );
}
