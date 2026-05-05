import heroCrop from "@/assets/hero-crop.jpg";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      <img
        src={heroCrop}
        alt="Multi-spectral aerial view of crop field"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-foreground/10" />

      <div className="relative container pb-20 pt-32">
        <div className="max-w-2xl animate-reveal-up">
          <p className="text-primary-foreground/70 text-sm font-medium tracking-widest uppercase mb-4">
            Multi-Spectral Image Analysis
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-[1.05] tracking-tight mb-6">
            Detect crop diseases before they spread
          </h1>
          <p className="text-primary-foreground/75 text-lg max-w-lg leading-relaxed mb-10">
            AI-powered severity assessment using multi-spectral imaging. Upload a leaf or field image and get instant diagnostics with actionable treatment plans.
          </p>
          <Link
            to="/analyze"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-lg font-medium text-sm hover:brightness-110 active:scale-[0.97] transition-all"
          >
            Start Analysis
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
