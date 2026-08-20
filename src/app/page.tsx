import EyeSplashScreen from "@/components/splash/EyeSplashScreen";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/hero/Hero";
import CapabilityStrip from "@/components/sections/CapabilityStrip";
import HowItWorks from "@/components/sections/HowItWorks";
import SupportedConditions from "@/components/sections/SupportedConditions";
import ArchitectureFlow from "@/components/sections/ArchitectureFlow";
import DetectionPanel from "@/components/detection/DetectionPanel";

export default function Page() {
  return (
    <>
      <EyeSplashScreen />

      <Navbar />

      <main className="relative">
        <Hero />
        <CapabilityStrip />
        <DetectionPanel />
        <ArchitectureFlow />
        {/* <HowItWorks /> */}
        <SupportedConditions />
      </main>

      <Footer />
    </>
  );
}