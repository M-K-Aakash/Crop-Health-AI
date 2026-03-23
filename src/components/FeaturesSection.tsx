import { Scan, Gauge, FlaskConical, Layers } from "lucide-react";
import { useScrollReveal } from "./useScrollReveal";

const features = [
  { icon: Scan, title: "Multi-Spectral Detection", desc: "Analyzes NIR, Red Edge, and visible bands to detect pathogen signatures invisible to the naked eye." },
  { icon: Gauge, title: "Severity Grading", desc: "5-level severity scale from healthy to critical, with confidence scores for each assessment." },
  { icon: FlaskConical, title: "Treatment Plans", desc: "Evidence-based fungicide, bactericide, and cultural practice recommendations per disease." },
  { icon: Layers, title: "Crop Coverage", desc: "Supports 40+ crop species including wheat, rice, maize, tomato, and grape varieties." },
];

const FeaturesSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="features" className="py-24 lg:py-32" ref={ref}>
      <div className="container">
        <div className={`text-center max-w-xl mx-auto mb-16 ${isVisible ? "animate-reveal-up" : "opacity-0"}`}>
          <p className="text-sm font-medium text-accent tracking-widest uppercase mb-3">Capabilities</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Precision meets speed</h2>
          <p className="text-muted-foreground leading-relaxed">
            From a single leaf photo to full-field drone surveys, CropSight delivers lab-grade diagnostics in seconds.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`surface-elevated rounded-xl p-6 hover:surface-elevated-hover transition-shadow duration-300 ${isVisible ? "animate-reveal-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 90 + 150}ms` }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-base mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
