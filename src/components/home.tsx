import NavBar from "./portfolio/NavBar";
import HeroSection from "./portfolio/HeroSection";
import AboutSection from "./portfolio/AboutSection";
import ProjectsSection from "./portfolio/ProjectsSection";
import ContactSection from "./portfolio/ContactSection";

function Home() {
  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#0D1117", fontFamily: "Space Grotesk, sans-serif" }}
    >
      <NavBar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}

export default Home;
