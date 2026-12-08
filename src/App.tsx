import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import GuestJourney from "./components/GuestJourney";
import LiveSection from "./components/LiveSection";
import Roles from "./components/Roles";
import BuiltSection from "./components/BuiltSection";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <main>
        <Features />
        <GuestJourney />
        <LiveSection />
        <Roles />
        <BuiltSection />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
