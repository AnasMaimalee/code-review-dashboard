import { useEffect } from "react";
import Header from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Review from "./components/sections/Review";

export default function App() {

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