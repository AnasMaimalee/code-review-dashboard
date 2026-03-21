import { useEffect } from "react";
import Header from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Review from "./components/sections/Review";

export default function App() {

  useEffect(() => {
    fetch("https://sample-owns-firewall-enough.trycloudflare.com/api/track-visitor", {
      method: "POST",
    }).catch(() => {});
  }, []);

  return (
    <div className="overflow-x-hidden">
      <Header />

      <main>
        <Review />
      </main>

      <Footer />
    </div>
  );
}