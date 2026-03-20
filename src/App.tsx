import { useEffect } from "react";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";



export default function App() {

  useEffect(() => {
    fetch("https://sample-owns-firewall-enough.trycloudflare.com/api/track-visitor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    }).catch(() => {
      // silently fail — analytics should never break UI
    });
  }, []);

  return (
    <div className="overflow-x-hidden">
      <Navbar />

      <main>
       
      </main>

      <Footer />
    </div>
  );
}
