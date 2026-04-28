import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Packages from "./pages/Packages";
import PackageDetail from "./pages/PackageDetail";
import DestinationsPage from "./pages/DestinationsPage";
import About from "./pages/About";
import Contact from "./pages/Contact";

import "./index.css";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
};

const NotFound = () => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "70vh",
      textAlign: "center",
      padding: "40px 24px",
      gap: 16,
    }}
  >
    <div style={{ fontSize: 80, lineHeight: 1, color: "var(--border)" }}>
      404
    </div>
    <h2 style={{ fontSize: 28 }}>Page Not Found</h2>
    <p style={{ color: "var(--text-light)", maxWidth: 340 }}>
      The page you're looking for doesn't exist or has been moved.
    </p>
    <a href="/" className="btn btn-coral" style={{ marginTop: 8 }}>
      ← Go Home
    </a>
  </div>
);

const AppShell = () => (
  <>
    <ScrollToTop />
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/packages" element={<Packages />} />
      <Route path="/packages/:slug" element={<PackageDetail />} />
      <Route path="/destinations" element={<DestinationsPage />} />
      <Route path="/destinations/:id" element={<DestinationsPage />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />

    {/* Floating WhatsApp button */}
    <a
      href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || "919876543210"}?text=${encodeURIComponent("Hi! I want to enquire about a travel package.")}`}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      title="Chat on WhatsApp"
      aria-label="Chat on WhatsApp"
    >
      💬
    </a>
  </>
);

const App = () => (
  <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ""}>
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  </GoogleOAuthProvider>
);

export default App;
