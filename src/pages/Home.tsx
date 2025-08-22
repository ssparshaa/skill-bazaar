import { useEffect, useState } from "react";
import HeroSection from "@/components/home/HeroSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import FeaturedServices from "@/components/home/FeaturedServices";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:5000"; // optional env override

const Home = () => {
  const [status, setStatus] = useState<string>("loading...");

  useEffect(() => {
    fetch(`${API_BASE}/api/health`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setStatus(String(data.status ?? "unknown")))
      .catch(() => setStatus("offline"));
  }, []);

  return (
    <div className="min-h-screen">
      <HeroSection />
      <CategoriesSection />
      <FeaturedServices />

      {/* Backend Status Section */}
      <div className="mt-8 p-4 text-center text-gray-700">
        <p>
          <span className="font-semibold">Backend status:</span> {status}
        </p>
      </div>
    </div>
  );
};

export default Home;
