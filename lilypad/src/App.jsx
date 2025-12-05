import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import rightBg from "./assets/hero-bg.svg";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="relative w-full min-h-screen bg-white overflow-hidden">

      {/* RIGHT SIDE BACKGROUND IMAGE */}
      <div
        className="
          hidden md:block
          absolute top-0 right-0
          w-[50%] md:w-[40%] h-full
          pointer-events-none
          z-0
        "
        style={{
          backgroundImage: `url(${rightBg})`,
          backgroundPosition: "right center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />

      {/* ACTUAL CONTENT (ABOVE BACKGROUND IMAGE) */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <AboutUs />
        <Footer />
      </div>

    </div>
  );
}

export default App;
