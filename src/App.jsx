import NavBar from "./components/NavBar";
import HeroSection from "./sections/HeroSection";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import MessageSection from "./sections/MessageSection";
import { useGSAP } from "@gsap/react";
import BenefitSection from "./sections/BenefitSection";
import FooterSection from "./sections/FooterSection";
import SetupInstruction from "./sections/SetupInstruction";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const App = () => {
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    });
  });

  return (
    <div
      className="min-h-screen w-full bg-white relative"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px),
          radial-gradient(circle 500px at 0% 20%, rgba(139,92,246,0.3), transparent),
          radial-gradient(circle 500px at 100% 0%, rgba(59,130,246,0.3), transparent)
        `,
        backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
      }}
    >
      <main>
        <NavBar />
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <HeroSection />
            <MessageSection />
            <SetupInstruction />
            <BenefitSection />
            <FooterSection />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
