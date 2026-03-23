import Navbar from "@/components/Navbar";
import AnalysisSection from "@/components/AnalysisSection";
import Footer from "@/components/Footer";

const Analyze = () => (
  <div className="min-h-screen">
    <Navbar />
    <div className="pt-16">
      <AnalysisSection />
    </div>
    <Footer />
  </div>
);

export default Analyze;
